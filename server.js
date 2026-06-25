const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Статические файлы
app.use(express.static(path.join(__dirname, './')));

// Конфигурация почты с environment variables
const createTransporter = () => {
    // Для тестирования без реальной почты
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.log('📧 Режим разработки: email не настроен, данные показываются в интерфейсе');
        return null;
    }

    return nodemailer.createTransporter({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

const transporter = createTransporter();

app.post('/api/send-credentials', async (req, res) => {
    try {
        const { firstName, lastName, email, login, password } = req.body;

        console.log('📝 Регистрация нового пользователя:', email);

        if (transporter) {
            try {
                const htmlContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Добро пожаловать в LearnPro!</title>
                </head>
                <body style="margin: 0; padding: 0; background: #f0f4ff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background: #f0f4ff; padding: 40px 20px;">
                        <tr>
                            <td align="center">
                                <table width="560" cellpadding="0" cellspacing="0" style="background: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 20px 60px rgba(99, 102, 241, 0.15);">
                                    
                                    <tr>
                                        <td style="padding: 32px 30px 24px; background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%); text-align: center;">
                                            <div style="font-size: 42px; margin-bottom: 6px;">🎓</div>
                                            <h1 style="color: #ffffff; font-size: 28px; font-weight: 800; margin: 0; letter-spacing: -0.5px;">LearnPro</h1>
                                            <p style="color: rgba(255,255,255,0.85); font-size: 14px; margin: 4px 0 0;">Образовательная платформа</p>
                                        </td>
                                    </tr>
                                    
                                    <tr>
                                        <td style="padding: 32px 30px 16px;">
                                            <h2 style="font-size: 22px; color: #0f172a; margin: 0 0 6px; font-weight: 700;">
                                                Добро пожаловать, ${firstName}! 👋
                                            </h2>
                                            <p style="color: #64748b; font-size: 15px; line-height: 1.6; margin: 0;">
                                                Вы зарегистрировались на образовательной платформе <strong>LearnPro</strong>.
                                            </p>
                                        </td>
                                    </tr>
                                    
                                    <tr>
                                        <td style="padding: 0 30px 16px;">
                                            <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 12px 16px; border-radius: 10px;">
                                                <p style="margin: 0; font-size: 13px; color: #92400e; display: flex; align-items: flex-start; gap: 10px;">
                                                    <span style="font-size: 18px; line-height: 1.4;">⚠️</span>
                                                    <span><strong>Важно:</strong> Сохраните эти данные! Они потребуются для входа в систему.</span>
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                    
                                    <tr>
                                        <td style="padding: 0 30px 20px;">
                                            <div style="background: #f8fafc; border-radius: 16px; padding: 20px 24px; border: 1px solid #e2e8f0;">
                                                
                                                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 16px;">
                                                    <span style="font-size: 20px;">🔐</span>
                                                    <h3 style="margin: 0; font-size: 16px; color: #0f172a; font-weight: 700;">Ваши данные для входа</h3>
                                                </div>
                                                
                                                <div style="margin-bottom: 14px;">
                                                    <p style="margin: 0 0 4px; font-size: 12px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Логин</p>
                                                    <div style="background: #ffffff; padding: 10px 14px; border-radius: 10px; border: 1px solid #e2e8f0; font-family: 'Courier New', monospace; font-size: 14px; color: #0f172a; word-break: break-all; overflow-wrap: break-word; line-height: 1.5;">
                                                        ${login}
                                                    </div>
                                                </div>
                                                
                                                <div style="margin-bottom: 14px;">
                                                    <p style="margin: 0 0 4px; font-size: 12px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Пароль</p>
                                                    <div style="background: #ffffff; padding: 10px 14px; border-radius: 10px; border: 1px solid #e2e8f0; font-family: 'Courier New', monospace; font-size: 14px; color: #0f172a; display: flex; justify-content: space-between; align-items: center;">
                                                        <span style="word-break: break-all;">${password}</span>
                                                        <span style="font-size: 14px; color: #94a3b8; flex-shrink: 0; margin-left: 10px;">🔒</span>
                                                    </div>
                                                </div>
                                                
                                                <div>
                                                    <p style="margin: 0 0 4px; font-size: 12px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Email</p>
                                                    <div style="background: #ffffff; padding: 10px 14px; border-radius: 10px; border: 1px solid #e2e8f0; font-family: 'Courier New', monospace; font-size: 14px; color: #0f172a; word-break: break-all; overflow-wrap: break-word;">
                                                        ${email}
                                                    </div>
                                                </div>
                                                
                                            </div>
                                        </td>
                                    </tr>
                                    
                                    <tr>
                                        <td style="padding: 0 30px 30px; text-align: center;">
                                            <a href="${process.env.SITE_URL || 'http://localhost:3001'}/dashboard.html" style="
                                                display: inline-block;
                                                background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
                                                color: #ffffff;
                                                text-decoration: none;
                                                font-weight: 700;
                                                font-size: 16px;
                                                padding: 14px 40px;
                                                border-radius: 12px;
                                                box-shadow: 0 4px 16px rgba(99, 102, 241, 0.35);
                                            ">
                                                🚀 Начать обучение
                                            </a>
                                        </td>
                                    </tr>
                                    
                                    <tr>
                                        <td style="background: #f8fafc; padding: 20px 30px; text-align: center; border-top: 1px solid #e2e8f0;">
                                            <p style="margin: 0 0 4px; color: #94a3b8; font-size: 13px;">
                                                © 2025 LearnPro — Ваш путь к IT-профессии
                                            </p>
                                            <p style="margin: 0; color: #cbd5e1; font-size: 12px;">
                                                📧 support@learnpro.ru &nbsp;·&nbsp; 📞 +7 (999) 123-45-67
                                            </p>
                                        </td>
                                    </tr>
                                    
                                </table>
                            </td>
                        </tr>
                    </table>
                </body>
                </html>
                `;

                const mailOptions = {
                    from: process.env.EMAIL_USER,
                    to: email,
                    subject: '🎓 Добро пожаловать в LearnPro! Ваши данные для входа',
                    html: htmlContent
                };

                await transporter.sendMail(mailOptions);
                console.log('✅ Email отправлен на:', email);
                
                return res.json({ 
                    success: true, 
                    message: '✅ Аккаунт создан! Данные отправлены на вашу почту.' 
                });

            } catch (emailError) {
                console.log('❌ Ошибка отправки email:', emailError.message);
            }
        }

        res.json({ 
            success: true, 
            message: '✅ Аккаунт создан! Сохраните ваши данные.',
            credentials: { login, password, email }
        });

    } catch (error) {
        console.error('❌ Ошибка регистрации:', error);
        res.json({ 
            success: false, 
            message: 'Ошибка при создании аккаунта' 
        });
    }
});

// API для проверки работы сервера
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'LearnPro server is running',
        timestamp: new Date().toISOString()
    });
});

// Все остальные маршруты отправляют index.html (для SPA)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`
🎓 LearnPro Platform
📍 Сервер запущен на порту: ${PORT}
🌐 Доступен по адресу: http://localhost:${PORT}
📧 Email сервис: ${transporter ? 'Настроен' : 'Режим разработки'}
    `);
});
// Добавьте в server.js
app.post('/api/admin/login', (req, res) => {
    const { email, password } = req.body;
    
    // Используйте переменные окружения!
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@learnpro.ru';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin2024!';
    
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        // Генерируем JWT токен
        const token = jwt.sign(
            { email, role: 'admin' },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '8h' }
        );
        
        res.json({
            success: true,
            token: token,
            admin: { email, name: 'Администратор' }
        });
    } else {
        res.status(401).json({ success: false, message: 'Неверные данные' });
    }
});
