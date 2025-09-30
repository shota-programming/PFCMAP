const express = require('express');
const router = express.Router();
// 一時的にモデルを無効化
// const { Restaurant, Menu } = require('../models');

// 全レストラン取得（地図表示用）
router.get('/', async (req, res) => {
  try {
    const { lat, lng, radius = 5, category } = req.query;
    
    // ダミーレストランデータを返す
    const restaurants = [
      {
        id: '1',
        name: 'ヘルシーカフェ グリーン',
        description: 'オーガニック食材を使用したヘルシーな料理を提供するカフェ',
        address: '東京都渋谷区渋谷1-1-1',
        latitude: 35.658034,
        longitude: 139.701636,
        category: 'cafe',
        phone: '03-1234-5678',
        website: 'https://example.com',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        menus: [
          {
            id: '1',
            restaurantId: '1',
            name: 'アボカドサラダ',
            description: '新鮮なアボカドとベビーリーフを使用したヘルシーサラダ',
            price: 680,
            protein: 8.5,
            fat: 15.2,
            carbohydrate: 12.8,
            calories: 245,
            category: 'サラダ',
            allergens: ['なし'],
            isAvailable: true,
            imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: '2',
            restaurantId: '1',
            name: 'サーモングリル',
            description: 'オメガ3脂肪酸が豊富なサーモンをシンプルにグリル',
            price: 1200,
            protein: 38.5,
            fat: 12.8,
            carbohydrate: 1.2,
            calories: 280,
            category: 'メイン',
            allergens: ['魚'],
            isAvailable: true,
            imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: '3',
            restaurantId: '1',
            name: 'キヌアサラダ',
            description: 'スーパーフードのキヌアと野菜のサラダ',
            price: 580,
            protein: 12.3,
            fat: 8.9,
            carbohydrate: 28.5,
            calories: 220,
            category: 'サラダ',
            allergens: ['なし'],
            isAvailable: true,
            imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        ]
      },
      {
        id: '2',
        name: 'プロテイン食堂 マッスル',
        description: '筋トレ愛好者向けの高タンパク質メニューを提供する食堂',
        address: '東京都新宿区新宿2-2-2',
        latitude: 35.690921,
        longitude: 139.700258,
        category: 'yakiniku',
        phone: '03-2345-6789',
        website: 'https://muscle-protein-cafe.com',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        menus: [
          {
            id: '3',
            restaurantId: '2',
            name: '鶏胸肉のグリル',
            description: '低脂質・高タンパク質の鶏胸肉をシンプルにグリル',
            price: 780,
            protein: 45.2,
            fat: 3.8,
            carbohydrate: 2.1,
            calories: 225,
            category: 'メイン',
            allergens: ['鶏肉'],
            isAvailable: true,
            imageUrl: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: '4',
            restaurantId: '2',
            name: 'プロテインシェイク',
            description: 'ホエイプロテインとバナナを使用した栄養補給ドリンク',
            price: 580,
            protein: 32.5,
            fat: 2.1,
            carbohydrate: 28.7,
            calories: 265,
            category: 'ドリンク',
            allergens: ['乳'],
            isAvailable: true,
            imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: '7',
            restaurantId: '2',
            name: 'サーモンのグリル',
            description: 'オメガ3脂肪酸が豊富なサーモンをシンプルにグリル',
            price: 1200,
            protein: 38.5,
            fat: 12.8,
            carbohydrate: 1.2,
            calories: 280,
            category: 'メイン',
            allergens: ['魚'],
            isAvailable: true,
            imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        ]
      },
      {
        id: '3',
        name: 'ラーメン屋 麺魂',
        description: '本格的な醤油ラーメンとチャーシューを提供するラーメン店',
        address: '東京都台東区浅草3-3-3',
        latitude: 35.7148,
        longitude: 139.7967,
        category: 'ramen',
        phone: '03-3456-7890',
        website: 'https://ramen-ichiban.com',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        menus: [
          {
            id: '5',
            restaurantId: '3',
            name: '醤油ラーメン',
            description: '本格的な醤油スープとチャーシュー、メンマの組み合わせ',
            price: 850,
            protein: 25.8,
            fat: 12.3,
            carbohydrate: 45.6,
            calories: 420,
            category: 'ラーメン',
            allergens: ['小麦', '豚肉', '大豆'],
            isAvailable: true,
            imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: '6',
            restaurantId: '3',
            name: '味噌ラーメン',
            description: '濃厚な味噌スープと野菜たっぷりのヘルシーラーメン',
            price: 880,
            protein: 28.2,
            fat: 14.1,
            carbohydrate: 42.3,
            calories: 445,
            category: 'ラーメン',
            allergens: ['小麦', '豚肉', '大豆'],
            isAvailable: true,
            imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop&crop=center',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: '8',
            restaurantId: '3',
            name: 'チャーシュー丼',
            description: '柔らかいチャーシューと温泉卵の組み合わせ',
            price: 680,
            protein: 22.5,
            fat: 8.9,
            carbohydrate: 35.2,
            calories: 320,
            category: '丼物',
            allergens: ['小麦', '豚肉', '卵'],
            isAvailable: true,
            imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop&crop=top',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        ]
      }
    ];

    // カテゴリ絞り込み
    let filteredRestaurants = restaurants;
    if (category) {
      filteredRestaurants = restaurants.filter(r => r.category === category);
    }

    res.json({
      success: true,
      data: filteredRestaurants,
      count: filteredRestaurants.length
    });
  } catch (error) {
    console.error('レストラン取得エラー:', error);
    res.status(500).json({
      success: false,
      error: 'レストラン情報の取得に失敗しました'
    });
  }
});

// 特定レストランの詳細取得
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // ダミーレストランデータ
    const restaurant = {
      id: '1',
      name: 'ヘルシーカフェ グリーン',
      description: 'オーガニック食材を使用したヘルシーな料理を提供するカフェ',
      address: '東京都渋谷区渋谷1-1-1',
      latitude: 35.658034,
      longitude: 139.701636,
      category: 'カフェ',
      phone: '03-1234-5678',
      website: 'https://example.com',
      isActive: true,
      menus: [
        {
          id: '1',
          restaurantId: '1',
          name: 'アボカドサラダ',
          description: '新鮮なアボカドとベビーリーフを使用したヘルシーサラダ',
          price: 680,
          protein: 8.5,
          fat: 15.2,
          carbohydrate: 12.8,
          calories: 245,
          category: 'サラダ',
          allergens: ['なし'],
          isAvailable: true,
          imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: '2',
          restaurantId: '1',
          name: 'キヌアボウル',
          description: 'スーパーフードのキヌアと野菜を組み合わせた栄養満点ボウル',
          price: 980,
          protein: 18.3,
          fat: 8.7,
          carbohydrate: 45.2,
          calories: 320,
          category: 'ボウル',
          allergens: ['なし'],
          isAvailable: true,
          imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&crop=center',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ]
    };

    res.json({
      success: true,
      data: restaurant
    });
  } catch (error) {
    console.error('レストラン詳細取得エラー:', error);
    res.status(500).json({
      success: false,
      error: 'レストラン詳細の取得に失敗しました'
    });
  }
});

// メニュー関連のAPIエンドポイント
// 全メニュー取得
router.get('/menus', async (req, res) => {
  try {
    const { restaurantId, category } = req.query;
    
    // ダミーメニューデータ
    const menus = [
      {
        id: '1',
        restaurantId: '1',
        name: 'アボカドサラダ',
        description: '新鮮なアボカドとベビーリーフを使用したヘルシーサラダ',
        price: 680,
        protein: 8.5,
        fat: 15.2,
        carbohydrate: 12.8,
        calories: 245,
        category: 'サラダ',
        allergens: ['なし'],
        isAvailable: true,
        imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        restaurantId: '1',
        name: 'キヌアボウル',
        description: 'スーパーフードのキヌアと野菜を組み合わせた栄養満点ボウル',
        price: 980,
        protein: 18.3,
        fat: 8.7,
        carbohydrate: 45.2,
        calories: 320,
        category: 'ボウル',
        allergens: ['なし'],
        isAvailable: true,
        imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&crop=center',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '3',
        restaurantId: '2',
        name: '鶏胸肉のグリル',
        description: '低脂質・高タンパク質の鶏胸肉をシンプルにグリル',
        price: 780,
        protein: 45.2,
        fat: 3.8,
        carbohydrate: 2.1,
        calories: 225,
        category: 'メイン',
        allergens: ['鶏肉'],
        isAvailable: true,
        imageUrl: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '4',
        restaurantId: '2',
        name: 'プロテインシェイク',
        description: 'ホエイプロテインとバナナを使用した栄養補給ドリンク',
        price: 580,
        protein: 32.5,
        fat: 2.1,
        carbohydrate: 28.7,
        calories: 265,
        category: 'ドリンク',
        allergens: ['乳'],
        isAvailable: true,
        imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '5',
        restaurantId: '3',
        name: '醤油ラーメン',
        description: '本格的な醤油スープとチャーシュー、メンマの組み合わせ',
        price: 850,
        protein: 25.8,
        fat: 12.3,
        carbohydrate: 45.6,
        calories: 420,
        category: 'ラーメン',
        allergens: ['小麦', '豚肉', '大豆'],
        isAvailable: true,
        imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '6',
        restaurantId: '3',
        name: '味噌ラーメン',
        description: '濃厚な味噌スープと野菜たっぷりのヘルシーラーメン',
        price: 880,
        protein: 28.2,
        fat: 14.1,
        carbohydrate: 42.3,
        calories: 445,
        category: 'ラーメン',
        allergens: ['小麦', '豚肉', '大豆'],
        isAvailable: true,
        imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop&crop=center',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    let filteredMenus = menus;
    
    if (restaurantId) {
      filteredMenus = menus.filter(m => m.restaurantId === restaurantId);
    }
    
    if (category) {
      filteredMenus = filteredMenus.filter(m => m.category === category);
    }

    res.json({
      success: true,
      data: filteredMenus,
      count: filteredMenus.length
    });
  } catch (error) {
    console.error('メニュー取得エラー:', error);
    res.status(500).json({
      success: false,
      error: 'メニュー情報の取得に失敗しました'
    });
  }
});

// メニュー作成
router.post('/menus', async (req, res) => {
  try {
    const menuData = req.body;
    
    // 新しいメニューIDを生成
    const newMenu = {
      id: Date.now().toString(),
      ...menuData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    res.status(201).json({
      success: true,
      data: newMenu,
      message: 'メニューが正常に作成されました'
    });
  } catch (error) {
    console.error('メニュー作成エラー:', error);
    res.status(500).json({
      success: false,
      error: 'メニューの作成に失敗しました'
    });
  }
});

// メニュー更新
router.put('/menus/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const updatedMenu = {
      ...updateData,
      id,
      updatedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      data: updatedMenu,
      message: 'メニューが正常に更新されました'
    });
  } catch (error) {
    console.error('メニュー更新エラー:', error);
    res.status(500).json({
      success: false,
      error: 'メニューの更新に失敗しました'
    });
  }
});

// メニュー削除
router.delete('/menus/:id', async (req, res) => {
  try {
    const { id } = req.params;

    res.json({
      success: true,
      message: 'メニューが正常に削除されました'
    });
  } catch (error) {
    console.error('メニュー削除エラー:', error);
    res.status(500).json({
      success: false,
      error: 'メニューの削除に失敗しました'
    });
  }
});

// レストラン別メニュー管理API
// 特定レストランのメニュー一覧取得
router.get('/:restaurantId/menus', async (req, res) => {
  try {
    const { restaurantId } = req.params;
    
    // ダミーメニューデータから該当レストランのメニューを取得
    const allMenus = [
      {
        id: '1',
        restaurantId: '1',
        name: 'アボカドサラダ',
        price: 680,
        protein: 8.5,
        fat: 15.2,
        carbs: 12.8,
        calories: 245,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
        tags: ['ヘルシー', 'サラダ', 'ベジタリアン'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        restaurantId: '1',
        name: 'サーモングリル',
        price: 1200,
        protein: 38.5,
        fat: 12.3,
        carbs: 5.2,
        calories: 285,
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
        tags: ['高タンパク', 'オメガ3', 'ヘルシー'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '3',
        restaurantId: '2',
        name: 'プロテインシェイク',
        price: 580,
        protein: 25.0,
        fat: 3.2,
        carbs: 15.8,
        calories: 185,
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop',
        tags: ['プロテイン', 'シェイク', 'トレーニング後'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    const restaurantMenus = allMenus.filter(menu => menu.restaurantId === restaurantId);

    res.json({
      success: true,
      menus: restaurantMenus,
      count: restaurantMenus.length
    });
  } catch (error) {
    console.error('レストランメニュー取得エラー:', error);
    res.status(500).json({
      success: false,
      error: 'メニュー情報の取得に失敗しました'
    });
  }
});

// 特定レストランにメニュー追加
router.post('/:restaurantId/menus', async (req, res) => {
  try {
    const { restaurantId } = req.params;
    const menuData = req.body;
    
    // 新しいメニューIDを生成
    const newMenu = {
      id: Date.now().toString(),
      restaurantId,
      ...menuData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    res.status(201).json({
      success: true,
      data: newMenu,
      message: 'メニューが正常に作成されました'
    });
  } catch (error) {
    console.error('メニュー作成エラー:', error);
    res.status(500).json({
      success: false,
      error: 'メニューの作成に失敗しました'
    });
  }
});

// 特定レストランのメニュー更新
router.put('/:restaurantId/menus/:menuId', async (req, res) => {
  try {
    const { restaurantId, menuId } = req.params;
    const updateData = req.body;
    
    const updatedMenu = {
      ...updateData,
      id: menuId,
      restaurantId,
      updatedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      data: updatedMenu,
      message: 'メニューが正常に更新されました'
    });
  } catch (error) {
    console.error('メニュー更新エラー:', error);
    res.status(500).json({
      success: false,
      error: 'メニューの更新に失敗しました'
    });
  }
});

// 特定レストランのメニュー削除
router.delete('/:restaurantId/menus/:menuId', async (req, res) => {
  try {
    const { restaurantId, menuId } = req.params;

    res.json({
      success: true,
      message: 'メニューが正常に削除されました'
    });
  } catch (error) {
    console.error('メニュー削除エラー:', error);
    res.status(500).json({
      success: false,
      error: 'メニューの削除に失敗しました'
    });
  }
});

module.exports = router;
