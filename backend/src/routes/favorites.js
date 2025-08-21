const express = require('express');
const router = express.Router();
// 一時的にモデルを無効化
// const { Favorite, Restaurant, Menu, User } = require('../models');

// ユーザーのお気に入り一覧取得
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'ユーザーIDが必要です'
      });
    }

    // ダミーファボリットデータ
    const favorites = [
      {
        id: '1',
        userId: userId,
        restaurantId: '1',
        menuId: null,
        type: 'restaurant',
        notes: 'ヘルシーな料理が美味しい',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        userId: userId,
        restaurantId: null,
        menuId: '1',
        type: 'menu',
        notes: 'アボカドが新鮮',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    res.json({
      success: true,
      data: favorites,
      count: favorites.length
    });

  } catch (error) {
    console.error('お気に入り取得エラー:', error);
    res.status(500).json({
      success: false,
      error: 'お気に入り情報の取得に失敗しました'
    });
  }
});

// お気に入り追加
router.post('/', async (req, res) => {
  try {
    const { userId, restaurantId, menuId, type, notes } = req.body;

    // バリデーション
    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'ユーザーIDが必要です'
      });
    }

    if (!restaurantId && !menuId) {
      return res.status(400).json({
        success: false,
        error: 'レストランIDまたはメニューIDが必要です'
      });
    }

    if (restaurantId && menuId) {
      return res.status(400).json({
        success: false,
        error: 'レストランIDとメニューIDは同時に指定できません'
      });
    }

    if (!type || !['restaurant', 'menu'].includes(type)) {
      return res.status(400).json({
        success: false,
        error: '有効なタイプを指定してください（restaurant または menu）'
      });
    }

    // ダミーファボリット作成
    const favorite = {
      id: Date.now().toString(),
      userId,
      restaurantId: restaurantId || null,
      menuId: menuId || null,
      type,
      notes: notes || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    res.status(201).json({
      success: true,
      data: favorite,
      message: 'お気に入りに追加しました（デモモード）'
    });

  } catch (error) {
    console.error('お気に入り追加エラー:', error);
    res.status(500).json({
      success: false,
      error: 'お気に入りの追加に失敗しました'
    });
  }
});

// お気に入り削除
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'ユーザーIDが必要です'
      });
    }

    res.json({
      success: true,
      message: 'お気に入りを削除しました（デモモード）'
    });

  } catch (error) {
    console.error('お気に入り削除エラー:', error);
    res.status(500).json({
      success: false,
      error: 'お気に入りの削除に失敗しました'
    });
  }
});

// お気に入り更新（メモなど）
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { notes } = req.body;
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'ユーザーIDが必要です'
      });
    }

    // ダミー更新処理
    const favorite = {
      id,
      notes: notes || '',
      updatedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      data: favorite,
      message: 'お気に入りを更新しました（デモモード）'
    });

  } catch (error) {
    console.error('お気に入り更新エラー:', error);
    res.status(500).json({
      success: false,
      error: 'お気に入りの更新に失敗しました'
    });
  }
});

module.exports = router;
