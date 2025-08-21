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
            name: 'アボカドサラダ',
            price: 680,
            protein: 8.5,
            fat: 15.2,
            carbohydrate: 12.8,
            calories: 245,
            isAvailable: true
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
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        menus: [
          {
            id: '2',
            name: '鶏胸肉のグリル',
            price: 780,
            protein: 45.2,
            fat: 3.8,
            carbohydrate: 2.1,
            calories: 225,
            isAvailable: true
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
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        menus: [
          {
            id: '3',
            name: '醤油ラーメン',
            price: 850,
            protein: 25.8,
            fat: 12.3,
            carbohydrate: 45.6,
            calories: 420,
            isAvailable: true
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
          name: 'アボカドサラダ',
          price: 680,
          protein: 8.5,
          fat: 15.2,
          carbohydrate: 12.8,
          calories: 245,
          isAvailable: true
        },
        {
          id: '2',
          name: 'キヌアボウル',
          price: 980,
          protein: 18.3,
          fat: 8.7,
          carbohydrate: 45.2,
          calories: 320,
          isAvailable: true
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

module.exports = router;
