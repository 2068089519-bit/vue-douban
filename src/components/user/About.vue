<template>
    <div id="about">
        <div class="page-header">
            <div class="header-content">
                <h1 class="page-title">关于我们</h1>
                <p class="page-subtitle">了解豆瓣，发现美好</p>
            </div>
        </div>
        
        <div class="content-section">
            <div class="logo-section">
                <div class="app-logo"></div>
                <h2 class="app-name">豆瓣</h2>
                <p class="app-slogan">记录生活，发现美好</p>
                <p class="app-version">版本 1.0.0</p>
            </div>
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">关于豆瓣</h2>
            </div>
            <div class="card">
                <p class="description">
                    豆瓣是一个集电影、图书、音乐于一体的综合文化平台。我们致力于为用户提供优质的内容发现和分享体验，让每个人都能找到自己喜欢的电影、好书和好音乐。
                </p>
                <p class="description">
                    在豆瓣，你可以：
                </p>
                <ul class="feature-list">
                    <li>✓ 发现热门电影、好书和好音乐</li>
                    <li>✓ 浏览详细的内容信息和评分</li>
                    <li>✓ 收藏你喜欢的内容</li>
                    <li>✓ 分享你的观影、阅读和听歌体验</li>
                </ul>
            </div>
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">联系我们</h2>
            </div>
            <div class="card">
                <div class="contact-item">
                    <div class="contact-icon email"></div>
                    <div class="contact-info">
                        <p class="contact-label">电子邮箱</p>
                        <p class="contact-value">contact@douban.com</p>
                    </div>
                </div>
                <div class="contact-item">
                    <div class="contact-icon website"></div>
                    <div class="contact-info">
                        <p class="contact-label">官方网站</p>
                        <p class="contact-value">www.douban.com</p>
                    </div>
                </div>
                <div class="contact-item">
                    <div class="contact-icon wechat"></div>
                    <div class="contact-info">
                        <p class="contact-label">微信公众号</p>
                        <p class="contact-value">豆瓣</p>
                    </div>
                </div>
                <div class="contact-item">
                    <div class="contact-icon weibo"></div>
                    <div class="contact-info">
                        <p class="contact-label">新浪微博</p>
                        <p class="contact-value">@豆瓣</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">隐私政策</h2>
            </div>
            <div class="card">
                <p class="description">
                    我们非常重视用户的隐私保护。您的个人信息将被严格保密，仅用于提供更好的服务体验。我们不会将您的个人信息出售或分享给任何第三方。
                </p>
                <p class="description">
                    如需了解更多，请查看我们的完整隐私政策和用户协议。
                </p>
            </div>
        </div>
        
        <div class="footer-section">
            <p class="copyright">© 2024 豆瓣</p>
            <p class="copyright-text">保留所有权利</p>
        </div>
    </div>
</template>

<script>
export default {
    created() {
        window.scrollTo(0, 0)
    }
}
</script>

<style lang="less">
#about {
    background: linear-gradient(180deg, #f5fff6 0%, #f5fff6 100%);
    min-height: 100vh;
    padding-bottom: 30px;
    
    .page-header {
        background: linear-gradient(135deg, #42BD56 0%, #3BA94D 100%);
        padding: 30px 18px;
        position: relative;
        overflow: hidden;
        
        &::before {
            content: '';
            position: absolute;
            top: -30%;
            right: -10%;
            width: 150px;
            height: 150px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
        }
        
        .page-title {
            font-size: 24px;
            color: #fff;
            margin: 0 0 6px 0;
            font-weight: 600;
            position: relative;
        }
        
        .page-subtitle {
            font-size: 13px;
            color: rgba(255, 255, 255, 0.9);
            margin: 0;
            position: relative;
        }
    }
    
    .content-section {
        padding: 0 18px;
        margin-top: 20px;
        
        .section-header {
            margin-bottom: 12px;
            
            .section-title {
                font-size: 17px;
                font-weight: 600;
                color: #424242;
                margin: 0;
                position: relative;
                
                &::before {
                    content: '';
                    position: absolute;
                    left: -8px;
                    top: 4px;
                    bottom: 4px;
                    width: 3px;
                    background: linear-gradient(180deg, #42BD56 0%, #3BA94D 100%);
                    border-radius: 2px;
                }
            }
        }
        
        .card {
            background: #fff;
            border-radius: 12px;
            padding: 16px;
            box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
            
            .description {
                font-size: 14px;
                color: #616161;
                line-height: 1.6;
                margin: 0 0 12px 0;
            }
            
            .feature-list {
                padding: 0;
                margin: 0;
                
                li {
                    list-style: none;
                    font-size: 14px;
                    color: #424242;
                    line-height: 2;
                }
            }
        }
    }
    
    .logo-section {
        background: #fff;
        border-radius: 16px;
        padding: 30px 20px;
        text-align: center;
        box-shadow: 0 4px 20px rgba(66, 189, 86, 0.12);
        margin-top: -16px;
        position: relative;
        z-index: 10;
        
        .app-logo {
            width: 80px;
            height: 80px;
            background: url(/static/img/logo.png) no-repeat center;
            background-size: contain;
            margin: 0 auto 16px;
            border-radius: 20px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        }
        
        .app-name {
            font-size: 22px;
            font-weight: 600;
            color: #424242;
            margin: 0 0 6px 0;
        }
        
        .app-slogan {
            font-size: 14px;
            color: #757575;
            margin: 0 0 8px 0;
        }
        
        .app-version {
            font-size: 12px;
            color: #bdbdbd;
            margin: 0;
        }
    }
    
    .contact-item {
        display: flex;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid #f5f5f5;
        
        &:last-child {
            border-bottom: none;
        }
        
        .contact-icon {
            width: 40px;
            height: 40px;
            border-radius: 10px;
            margin-right: 14px;
            
            &.email {
                background: linear-gradient(135deg, #42BD56 0%, #3BA94D 100%);
            }
            
            &.website {
                background: linear-gradient(135deg, #1e88e5 0%, #1565c0 100%);
            }
            
            &.wechat {
                background: linear-gradient(135deg, #07c160 0%, #06ad56 100%);
            }
            
            &.weibo {
                background: linear-gradient(135deg, #e6162d 0%, #cc1428 100%);
            }
        }
        
        .contact-info {
            flex: 1;
            
            .contact-label {
                font-size: 12px;
                color: #9e9e9e;
                margin: 0 0 2px 0;
            }
            
            .contact-value {
                font-size: 14px;
                color: #424242;
                margin: 0;
                font-weight: 500;
            }
        }
    }
    
    .footer-section {
        margin-top: 40px;
        padding: 20px 18px;
        text-align: center;
        
        .copyright {
            font-size: 13px;
            color: #9e9e9e;
            margin: 0 0 4px 0;
        }
        
        .copyright-text {
            font-size: 11px;
            color: #bdbdbd;
            margin: 0;
        }
    }
}
</style>
