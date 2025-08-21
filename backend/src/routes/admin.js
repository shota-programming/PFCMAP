const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
// 一時的にモデルを無効化
// const { Admin, Restaurant, Menu } = require('../models');

// 管理者ログイン
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        error: 'ユーザー名とパスワードを入力してください'
      });
    }

    // 一時的にダミーログイン処理
    if (username === 'admin' && password === 'admin123') {
      const token = jwt.sign(
        { 
          id: 'dummy-id', 
          username: 'admin', 
          role: 'super_admin' 
        },
        process.env.JWT_SECRET || 'your_jwt_secret_here',
        { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
      );

      res.json({
        success: true,
        data: {
          token,
          admin: {
            id: 'dummy-id',
            username: 'admin',
            displayName: 'システム管理者',
            role: 'super_admin',
            department: 'IT部門'
          }
        },
        message: 'ログインに成功しました（デモモード）'
      });
    } else {
      res.status(401).json({
        success: false,
        error: 'ユーザー名またはパスワードが正しくありません'
      });
    }

  } catch (error) {
    console.error('管理者ログインエラー:', error);
    res.status(500).json({
      success: false,
      error: 'ログイン処理に失敗しました'
    });
  }
});

// 管理者情報取得（認証済み）
router.get('/profile', async (req, res) => {
  try {
    // ダミー管理者情報を返す
    res.json({
      success: true,
      data: {
        id: 'dummy-id',
        username: 'admin',
        displayName: 'システム管理者',
        role: 'super_admin',
        department: 'IT部門',
        isActive: true
      }
    });

  } catch (error) {
    console.error('管理者情報取得エラー:', error);
    res.status(500).json({
      success: false,
      error: '管理者情報の取得に失敗しました'
    });
  }
});

// レストラン管理 - 一覧取得
router.get('/restaurants', async (req, res) => {
  try {
    // ダミーレストランデータを返す
    const restaurants = [
      {
        id: '1',
        name: 'ヘルシーカフェ グリーン',
        description: 'オーガニック食材を使用したヘルシーな料理を提供するカフェ',
        address: '東京都渋谷区渋谷1-1-1',
        category: 'カフェ',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        name: 'プロテイン食堂 マッスル',
        description: '筋トレ愛好者向けの高タンパク質メニューを提供する食堂',
        address: '東京都新宿区新宿2-2-2',
        category: '食堂',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    res.json({
      success: true,
      data: restaurants,
      count: restaurants.length
    });

  } catch (error) {
    console.error('レストラン一覧取得エラー:', error);
    res.status(500).json({
      success: false,
      error: 'レストラン一覧の取得に失敗しました'
    });
  }
});

// レストラン管理 - 新規作成
router.post('/restaurants', async (req, res) => {
  try {
    const {
      name,
      description,
      address,
      latitude,
      longitude,
      category,
      phone,
      website,
      openingHours
    } = req.body;

    // 必須項目チェック
    if (!name || !address || !category) {
      return res.status(400).json({
        success: false,
        error: '必須項目が不足しています'
      });
    }

    // ダミーレストラン作成
    const restaurant = {
      id: Date.now().toString(),
      name,
      description,
      address,
      latitude: parseFloat(latitude) || 35.658034,
      longitude: parseFloat(longitude) || 139.701636,
      category,
      phone,
      website,
      openingHours,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    res.status(201).json({
      success: true,
      data: restaurant,
      message: 'レストランを登録しました（デモモード）'
    });

  } catch (error) {
    console.error('レストラン作成エラー:', error);
    res.status(500).json({
      success: false,
      error: 'レストランの登録に失敗しました'
    });
  }
});

// レストラン管理 - 更新
router.put('/restaurants/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // ダミー更新処理
    const restaurant = {
      id,
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      data: restaurant,
      message: 'レストラン情報を更新しました（デモモード）'
    });

  } catch (error) {
    console.error('レストラン更新エラー:', error);
    res.status(500).json({
      success: false,
      error: 'レストラン情報の更新に失敗しました'
    });
  }
});

// レストラン管理 - 削除
router.delete('/restaurants/:id', async (req, res) => {
  try {
    const { id } = req.params;

    res.json({
      success: true,
      message: 'レストランを削除しました（デモモード）'
    });

  } catch (error) {
    console.error('レストラン削除エラー:', error);
    res.status(500).json({
      success: false,
      error: 'レストランの削除に失敗しました'
    });
  }
});

module.exports = router;
