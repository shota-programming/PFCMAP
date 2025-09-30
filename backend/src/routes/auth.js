const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ダミーユーザーデータ（実際の実装ではデータベースを使用）
const users = [
  {
    id: '1',
    email: 'test@example.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    displayName: 'テストユーザー',
    phone: '090-1234-5678',
    isActive: true,
    lastLoginAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// ユーザー登録
router.post('/register', async (req, res) => {
  try {
    const { email, password, displayName, phone } = req.body;

    // バリデーション
    if (!email || !password || !displayName || !phone) {
      return res.status(400).json({
        success: false,
        error: 'メールアドレス、パスワード、お名前、電話番号は必須です'
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        error: 'パスワードは8文字以上で入力してください'
      });
    }

    // 既存ユーザーチェック
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'このメールアドレスは既に使用されています'
      });
    }

    // パスワードハッシュ化
    const hashedPassword = await bcrypt.hash(password, 10);

    // 新しいユーザー作成
    const newUser = {
      id: (users.length + 1).toString(),
      email,
      password: hashedPassword,
      displayName,
      phone,
      isActive: true,
      lastLoginAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    users.push(newUser);

    // JWTトークン生成
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // レスポンス用のユーザー情報（パスワードは除外）
    const userResponse = {
      id: newUser.id,
      email: newUser.email,
      displayName: newUser.displayName,
      phone: newUser.phone,
      isActive: newUser.isActive,
      lastLoginAt: newUser.lastLoginAt,
      createdAt: newUser.createdAt,
      updatedAt: newUser.updatedAt,
    };

    res.json({
      success: true,
      message: 'ユーザー登録が完了しました',
      token,
      user: userResponse
    });

  } catch (error) {
    console.error('ユーザー登録エラー:', error);
    res.status(500).json({
      success: false,
      error: 'ユーザー登録に失敗しました'
    });
  }
});

// ユーザーログイン
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // バリデーション
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'メールアドレスとパスワードは必須です'
      });
    }

    // ユーザー検索
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'メールアドレスまたはパスワードが正しくありません'
      });
    }

    // パスワード検証
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: 'メールアドレスまたはパスワードが正しくありません'
      });
    }

    // アカウント有効性チェック
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        error: 'アカウントが無効です'
      });
    }

    // 最終ログイン時刻更新
    user.lastLoginAt = new Date().toISOString();
    user.updatedAt = new Date().toISOString();

    // JWTトークン生成
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // レスポンス用のユーザー情報（パスワードは除外）
    const userResponse = {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      phone: user.phone,
      isActive: user.isActive,
      lastLoginAt: user.lastLoginAt,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    res.json({
      success: true,
      message: 'ログインに成功しました',
      token,
      user: userResponse
    });

  } catch (error) {
    console.error('ログインエラー:', error);
    res.status(500).json({
      success: false,
      error: 'ログインに失敗しました'
    });
  }
});

// ユーザー情報取得
router.get('/profile', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        error: '認証トークンが必要です'
      });
    }

    // JWTトークン検証
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = users.find(u => u.id === decoded.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'ユーザーが見つかりません'
      });
    }

    // レスポンス用のユーザー情報（パスワードは除外）
    const userResponse = {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      phone: user.phone,
      isActive: user.isActive,
      lastLoginAt: user.lastLoginAt,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    res.json({
      success: true,
      user: userResponse
    });

  } catch (error) {
    console.error('プロフィール取得エラー:', error);
    res.status(401).json({
      success: false,
      error: '認証に失敗しました'
    });
  }
});

module.exports = router;
