import { Router, Response } from 'express';
import crypto from 'crypto';
import { dbRun, dbAll, dbGet } from '../db/database.js';
import { optionalAuthenticateToken, AuthenticatedRequest } from '../security/auth.js';

export const forumRouter = Router();

// GET /api/v1/forum/posts
forumRouter.get('/posts', async (_req, res, next) => {
  try {
    const posts = await dbAll('SELECT * FROM forum_posts ORDER BY created_at DESC');

    // Seed default posts if empty
    if (posts.length === 0) {
      const defaultPosts = [
        {
          id: 'fp-1',
          user_id: 'default_demo_user',
          author_name: 'Baldev Singh',
          role: 'Progressive Farmer',
          location: 'Nagpur Rural, MH',
          title: '30% higher Wheat tillering using ICAR Split Urea schedule!',
          content: 'Applied DAP basal at sowing and first urea top dressing on exactly Day 21 (CRI stage). Visible canopy difference in 5 days!',
          crop_tag: 'Wheat',
          likes: 42,
          is_verified: 1,
          image: '🌾',
        },
        {
          id: 'fp-2',
          user_id: 'default_demo_user',
          author_name: 'Dr. S. K. Deshmukh',
          role: 'KVK Lead Agronomist',
          location: 'Krishi Vigyan Kendra',
          title: 'Advisory: Early Whitefly prevention in Cotton',
          content: 'Install 10-12 yellow sticky traps per acre before flowering. Spray 5% Neem Seed Kernel Extract (NSKE) at first sighting.',
          crop_tag: 'Cotton',
          likes: 89,
          is_verified: 1,
          image: '🩺',
        },
      ];

      for (const p of defaultPosts) {
        await dbRun(
          'INSERT OR IGNORE INTO forum_posts (id, user_id, author_name, role, location, title, content, crop_tag, likes, is_verified, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [p.id, p.user_id, p.author_name, p.role, p.location, p.title, p.content, p.crop_tag, p.likes, p.is_verified, p.image]
        );
      }
    }

    const allPosts = await dbAll('SELECT * FROM forum_posts ORDER BY created_at DESC');
    const postsWithComments = await Promise.all(
      allPosts.map(async p => {
        const comments = await dbAll('SELECT * FROM forum_comments WHERE post_id = ? ORDER BY created_at ASC', [p.id]);
        return {
          id: p.id,
          authorName: p.author_name,
          authorRole: p.role,
          authorLocation: p.location,
          title: p.title,
          content: p.content,
          cropTag: p.crop_tag,
          likesCount: p.likes,
          isVerifiedAnswer: p.is_verified === 1,
          image: p.image,
          timestamp: p.created_at,
          comments: comments.map(c => ({
            id: c.id,
            authorName: c.author_name,
            authorRole: c.role,
            content: c.content,
            isExpert: c.is_expert === 1,
            timestamp: c.created_at,
          })),
        };
      })
    );

    res.json({ success: true, data: postsWithComments });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/forum/posts
forumRouter.post('/posts', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const { authorName, role, location, title, content, cropTag, image } = req.body;

    if (!title || !content) {
      res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Title and content are required.' } });
      return;
    }

    const postId = `fp_${crypto.randomUUID()}`;
    await dbRun(
      `INSERT INTO forum_posts (id, user_id, author_name, role, location, title, content, crop_tag, likes, is_verified, image)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        postId,
        userId,
        authorName || 'Farmer',
        role || 'Farmer',
        location || 'Nagpur, MH',
        title,
        content,
        cropTag || 'General',
        0,
        0,
        image || '🌾',
      ]
    );

    res.status(201).json({ success: true, message: 'Post published to Kisan Chopal.' });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/forum/posts/:id/like
forumRouter.post('/posts/:id/like', async (req, res, next) => {
  try {
    const postId = req.params.id;
    await dbRun('UPDATE forum_posts SET likes = likes + 1 WHERE id = ?', [postId]);
    const updated = await dbGet<{ likes: number }>('SELECT likes FROM forum_posts WHERE id = ?', [postId]);
    res.json({ success: true, data: { likes: updated?.likes || 0 } });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/forum/posts/:id/comments
forumRouter.post('/posts/:id/comments', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const postId = req.params.id;
    const { authorName, role, content, isExpert } = req.body;

    if (!content) {
      res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Comment content is required.' } });
      return;
    }

    const commentId = `fc_${crypto.randomUUID()}`;
    await dbRun(
      `INSERT INTO forum_comments (id, post_id, author_name, role, content, is_expert)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [commentId, postId, authorName || 'Farmer', role || 'Farmer', content, isExpert ? 1 : 0]
    );

    res.status(201).json({ success: true, message: 'Comment added.' });
  } catch (err) {
    next(err);
  }
});
