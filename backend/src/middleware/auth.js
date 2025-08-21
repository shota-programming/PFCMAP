const jwt = require('jsonwebtoken');
const { Admin } = require('../models');

// JWT認証ミドルウェア
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'アクセストークンが必要です'
      });
    }

    // JWTトークンの検証
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret_here');
    
    // 管理者情報の取得
    const admin = await Admin.findByPk(decoded.id);
    
    if (!admin || !admin.isActive) {
      return res.status(401).json({
        success: false,
        error: '無効なトークンです'
      });
    }

    // リクエストオブジェクトに管理者情報を設定
    req.admin = {
      id: admin.id,
      username: admin.username,
      role: admin.role,
      displayName: admin.displayName
    };

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'トークンの有効期限が切れています'
      });
    }
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        error: '無効なトークンです'
      });
    }

    console.error('認証エラー:', error);
    res.status(500).json({
      success: false,
      error: '認証処理に失敗しました'
    });
  }
};

// 権限チェックミドルウェア
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.admin) {
      return res.status(401).json({
        success: false,
        error: '認証が必要です'
      });
    }

    if (!roles.includes(req.admin.role)) {
      return res.status(403).json({
        success: false,
        error: 'この操作を実行する権限がありません'
      });
    }

    next();
  };
};

// スーパー管理者のみ
const requireSuperAdmin = requireRole(['super_admin']);

// 管理者以上
const requireAdmin = requireRole(['super_admin', 'admin']);

// 編集者以上
const requireEditor = requireRole(['super_admin', 'admin', 'editor']);

module.exports = {
  authenticateToken,
  requireRole,
  requireSuperAdmin,
  requireAdmin,
  requireEditor
};
