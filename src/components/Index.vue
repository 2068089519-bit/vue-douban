<template>
    <div id="index">
        <div class="banner-section">
            <div class="banner-content">
                <h1 class="banner-title">探索精神世界</h1>
                <p class="banner-subtitle">发现好电影、好书、好音乐</p>
            </div>
        </div>
        
        <div class="quick-nav">
            <div class="nav-card" @click="goToHotMovies">
                <div class="card-icon movie-icon"></div>
                <span class="card-title">影院热映</span>
                <span class="card-desc">近期热门电影</span>
            </div>
            <div class="nav-card" @click="goTo('movie')">
                <div class="card-icon movie-icon"></div>
                <span class="card-title">电影</span>
                <span class="card-desc">发现好电影</span>
            </div>
            <div class="nav-card" @click="goTo('book')">
                <div class="card-icon book-icon"></div>
                <span class="card-title">图书</span>
                <span class="card-desc">阅读好书</span>
            </div>
            <div class="nav-card" @click="goTo('music')">
                <div class="card-icon music-icon"></div>
                <span class="card-title">音乐</span>
                <span class="card-desc">聆听好音乐</span>
            </div>
        </div>
        
        <div class="section">
            <div class="section-header">
                <h2 class="section-title">热门推荐</h2>
                <span class="section-more" @click="goToHotMore">更多 ›</span>
            </div>
            <div class="hot-items">
                <div class="hot-item" v-for="item in hotItems" :key="item.id">
                    <div class="item-poster">
                        <img :src="item.poster" :alt="item.title" class="poster-img" @error="handleImageError"/>
                        <div class="rating-tag" v-if="item.rating">
                            <span class="rating-text">{{ item.rating }}</span>
                        </div>
                    </div>
                    <div class="item-info">
                        <h3 class="item-title">{{ item.title }}</h3>
                        <p class="item-subtitle">{{ item.subtitle }}</p>
                        <span class="item-category" :style="{background: item.categoryColor}">{{ item.category }}</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="section">
            <div class="section-header">
                <h2 class="section-title">新闻资讯</h2>
            </div>
            <div class="news-list">
                <div class="news-card" v-for="news in newss" :key="news.id">
                    <div class="news-image">
                        <img :src="news.image" :alt="news.title" class="news-img" @error="handleImageError"/>
                    </div>
                    <div class="news-content">
                        <h3 class="news-title">{{ news.title }}</h3>
                        <p class="news-desc">{{ news.content }}</p>
                        <div class="news-meta">
                            <span class="news-author">by {{ news.name }}</span>
                            <span class="news-source" :style="{background: news.sourceColor, color: '#fff'}">
                                {{ news.source }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="footer-section">
            <div class="footer-content">
                <p class="footer-text">© 2024 豆瓣</p>
                <p class="footer-links">
                    <span>关于我们</span>
                    <span>·</span>
                    <span>联系我们</span>
                    <span>·</span>
                    <span>帮助中心</span>
                </p>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            hotItems: [
                {
                    id: 1,
                    title: '流浪地球2',
                    subtitle: '科幻冒险巨制',
                    category: '电影',
                    categoryColor: '#2384e8',
                    rating: '8.3',
                    poster: 'https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2886966648.jpg'
                },
                {
                    id: 2,
                    title: '活着',
                    subtitle: '余华经典作品',
                    category: '图书',
                    categoryColor: '#9f7860',
                    rating: '9.4',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s1072305.jpg'
                },
                {
                    id: 3,
                    title: '夜的第七章',
                    subtitle: '周杰伦专辑',
                    category: '音乐',
                    categoryColor: '#E4A813',
                    rating: '9.2',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s1322317.jpg'
                },
                {
                    id: 4,
                    title: '满江红',
                    subtitle: '悬疑喜剧',
                    category: '电影',
                    categoryColor: '#2384e8',
                    rating: '7.8',
                    poster: 'https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2874006092.jpg'
                }
            ],
            newss: [
                {
                    id: 0,
                    title: '2024年最值得期待的10部科幻电影',
                    content: '从星际穿越到人工智能，科幻电影正在引领我们探索未知的未来世界。今年将有多部重磅科幻大作上映。',
                    name: '影评人小王',
                    source: '电影资讯',
                    sourceColor: '#2384e8',
                    image: 'https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2886966648.jpg'
                },
                {
                    id: 1,
                    title: '年度好书推荐：这5本书改变了我的思维方式',
                    content: '阅读是最好的投资。本文精选年度最具影响力的5本好书，涵盖心理学、经济学、哲学等多个领域。',
                    name: '读书人小李',
                    source: '读书分享',
                    sourceColor: '#9f7860',
                    image: 'https://img9.doubanio.com/view/subject/s/public/s1072305.jpg'
                },
                {
                    id: 2,
                    title: '华语乐坛新生代：这些歌手正在定义未来',
                    content: '从流行到独立，从R&B到摇滚，华语乐坛正在迎来一波新的创作浪潮。一起来认识这些才华横溢的新生代歌手。',
                    name: '音乐达人小张',
                    source: '音乐评论',
                    sourceColor: '#E4A813',
                    image: 'https://img9.doubanio.com/view/subject/s/public/s1322317.jpg'
                },
                {
                    id: 3,
                    title: '豆瓣年度榜单公布：你的年度最爱上榜了吗？',
                    content: '豆瓣年度榜单新鲜出炉！从电影到图书，从音乐到游戏，这份榜单汇集了全年最受用户喜爱的内容。',
                    name: '编辑小陈',
                    source: '年度盘点',
                    sourceColor: '#42BD56',
                    image: 'https://img9.doubanio.com/view/subject/s/public/s29708471.jpg'
                }
            ] 
        };
    },
    created() {
        this.toTop();
    },
    methods: {
        toTop() {
            window.scrollTo(0, 0);
        },
        handleImageError(event) {
            event.target.src = '/static/preview/index.png';
        },
        goTo(route) {
            this.$router.push({ name: route });
        },
        goToHotMovies() {
            this.$router.push({ name: 'hotMovies' });
        },
        goToHotMore() {
            this.$router.push({ name: 'hotMore' });
        }
    }
}
</script>

<style lang="less">
#index {
    background: linear-gradient(180deg, #e8f5e9 0%, #f5fff6 100%);
    min-height: 100vh;
    padding-bottom: 30px;
    
    .banner-section {
        background: linear-gradient(135deg, #42BD56 0%, #3BA94D 50%, #2E8B57 100%);
        padding: 40px 18px;
        position: relative;
        overflow: hidden;
        
        &::before {
            content: '';
            position: absolute;
            top: -50%;
            right: -20%;
            width: 200px;
            height: 200px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
        }
        
        &::after {
            content: '';
            position: absolute;
            bottom: -30%;
            left: -10%;
            width: 150px;
            height: 150px;
            background: rgba(255, 255, 255, 0.08);
            border-radius: 50%;
        }
        
        .banner-content {
            position: relative;
            z-index: 1;
        }
        
        .banner-title {
            font-size: 26px;
            color: #fff;
            margin: 0 0 8px 0;
            font-weight: 600;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .banner-subtitle {
            font-size: 14px;
            color: rgba(255, 255, 255, 0.85);
            margin: 0;
        }
    }
    
    .quick-nav {
        display: flex;
        padding: 16px 12px;
        gap: 8px;
        margin-top: -20px;
        position: relative;
        z-index: 10;
        
        .nav-card {
            flex: 1;
            background: #fff;
            border-radius: 16px;
            padding: 16px 8px;
            text-align: center;
            box-shadow: 0 4px 20px rgba(66, 189, 86, 0.15);
            cursor: pointer;
            transition: all 0.3s ease;
            
            &:hover {
                transform: translateY(-4px);
                box-shadow: 0 8px 30px rgba(66, 189, 86, 0.25);
            }
            
            .card-icon {
                width: 36px;
                height: 36px;
                border-radius: 12px;
                margin: 0 auto 10px;
                
                &.movie-icon {
                    background: linear-gradient(135deg, #2384e8 0%, #1a6bc4 100%);
                }
                
                &.book-icon {
                    background: linear-gradient(135deg, #9f7860 0%, #8a6352 100%);
                }
                
                &.music-icon {
                    background: linear-gradient(135deg, #E4A813 0%, #c48e0f 100%);
                }
            }
            
            .card-title {
                display: block;
                font-size: 14px;
                font-weight: 500;
                color: #333;
                margin-bottom: 2px;
            }
            
            .card-desc {
                display: block;
                font-size: 11px;
                color: #999;
            }
        }
    }
    
    .section {
        padding: 0 18px;
        margin-top: 24px;
        
        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 16px;
            
            .section-title {
                font-size: 18px;
                font-weight: 600;
                color: #333;
                margin: 0;
                position: relative;
                
                &::before {
                    content: '';
                    position: absolute;
                    left: -8px;
                    top: 4px;
                    bottom: 4px;
                    width: 4px;
                    background: linear-gradient(180deg, #42BD56 0%, #3BA94D 100%);
                    border-radius: 2px;
                }
            }
            
            .section-more {
                font-size: 13px;
                color: #42BD56;
                cursor: pointer;
            }
        }
        
        .hot-items {
            display: flex;
            overflow-x: auto;
            gap: 12px;
            padding-bottom: 8px;
            scrollbar-width: none;
            
            &::-webkit-scrollbar {
                display: none;
            }
            
            .hot-item {
                flex-shrink: 0;
                width: 120px;
                background: #fff;
                border-radius: 12px;
                overflow: hidden;
                box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
                cursor: pointer;
                transition: all 0.3s ease;
                
                &:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
                }
                
                .item-poster {
                    position: relative;
                    width: 120px;
                    height: 160px;
                    
                    .poster-img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        background: #f0f0f0;
                    }
                    
                    .rating-tag {
                        position: absolute;
                        top: 8px;
                        right: 8px;
                        background: linear-gradient(135deg, #FFB800 0%, #FF9500 100%);
                        padding: 2px 6px;
                        border-radius: 4px;
                        
                        .rating-text {
                            color: #fff;
                            font-size: 12px;
                            font-weight: bold;
                        }
                    }
                }
                
                .item-info {
                    padding: 10px;
                    
                    .item-title {
                        font-size: 13px;
                        font-weight: 500;
                        color: #333;
                        margin: 0 0 4px 0;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                    }
                    
                    .item-subtitle {
                        font-size: 11px;
                        color: #999;
                        margin: 0 0 6px 0;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                    }
                    
                    .item-category {
                        display: inline-block;
                        padding: 2px 8px;
                        font-size: 10px;
                        border-radius: 4px;
                    }
                }
            }
        }
        
        .news-list {
            display: flex;
            flex-direction: column;
            gap: 16px;
            
            .news-card {
                display: flex;
                background: #fff;
                border-radius: 16px;
                overflow: hidden;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
                cursor: pointer;
                transition: all 0.3s ease;
                
                &:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
                }
                
                .news-image {
                    width: 100px;
                    flex-shrink: 0;
                    
                    .news-img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        background: #f0f0f0;
                    }
                }
                
                .news-content {
                    flex: 1;
                    padding: 12px 14px;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    
                    .news-title {
                        font-size: 15px;
                        font-weight: 500;
                        color: #333;
                        margin: 0 0 6px 0;
                        line-height: 1.4;
                        display: -webkit-box;
                        -webkit-line-clamp: 2;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                    }
                    
                    .news-desc {
                        font-size: 12px;
                        color: #999;
                        margin: 0 0 10px 0;
                        line-height: 1.5;
                        display: -webkit-box;
                        -webkit-line-clamp: 2;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                    }
                    
                    .news-meta {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        
                        .news-author {
                            font-size: 11px;
                            color: #ccc;
                        }
                        
                        .news-source {
                            padding: 3px 10px;
                            font-size: 11px;
                            border-radius: 10px;
                        }
                    }
                }
            }
        }
    }
    
    .footer-section {
        margin-top: 40px;
        padding: 24px 18px;
        background: #fff;
        border-top: 1px solid #f0f0f0;
        
        .footer-content {
            text-align: center;
            
            .footer-text {
                font-size: 12px;
                color: #999;
                margin: 0 0 8px 0;
            }
            
            .footer-links {
                font-size: 11px;
                color: #ccc;
                margin: 0;
                
                span {
                    margin: 0 4px;
                }
            }
        }
    }
}
</style>
