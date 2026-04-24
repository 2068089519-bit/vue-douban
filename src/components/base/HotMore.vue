<template>
    <div id="hotMore">
        <div class="page-header">
            <div class="header-content">
                <h1 class="page-title">热门推荐</h1>
                <p class="page-subtitle">发现更多精彩内容</p>
            </div>
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">热门电影</h2>
            </div>
            <div class="items-grid">
                <div class="item-card" v-for="item in movieItems" :key="item.id" @click="goToDetail(item)">
                    <div class="item-poster">
                        <img :src="item.poster" :alt="item.title" class="poster-img"/>
                        <div class="rating-tag" v-if="item.rating">
                            <span class="rating-text">{{ item.rating }}</span>
                        </div>
                    </div>
                    <div class="item-info">
                        <h3 class="item-title">{{ item.title }}</h3>
                        <p class="item-subtitle">{{ item.subtitle }}</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">热门图书</h2>
            </div>
            <div class="items-grid">
                <div class="item-card" v-for="item in bookItems" :key="item.id" @click="goToDetail(item)">
                    <div class="item-poster">
                        <img :src="item.poster" :alt="item.title" class="poster-img"/>
                        <div class="rating-tag" v-if="item.rating">
                            <span class="rating-text">{{ item.rating }}</span>
                        </div>
                    </div>
                    <div class="item-info">
                        <h3 class="item-title">{{ item.title }}</h3>
                        <p class="item-subtitle">{{ item.subtitle }}</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">热门音乐</h2>
            </div>
            <div class="items-grid">
                <div class="item-card" v-for="item in musicItems" :key="item.id" @click="goToDetail(item)">
                    <div class="item-poster">
                        <img :src="item.poster" :alt="item.title" class="poster-img"/>
                        <div class="rating-tag" v-if="item.rating">
                            <span class="rating-text">{{ item.rating }}</span>
                        </div>
                    </div>
                    <div class="item-info">
                        <h3 class="item-title">{{ item.title }}</h3>
                        <p class="item-subtitle">{{ item.subtitle }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            movieItems: [
                {
                    id: 1,
                    title: '流浪地球2',
                    subtitle: '科幻冒险巨制',
                    category: 'movie',
                    rating: '8.3',
                    poster: 'https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2886966648.jpg'
                },
                {
                    id: 2,
                    title: '满江红',
                    subtitle: '悬疑喜剧',
                    category: 'movie',
                    rating: '7.8',
                    poster: 'https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2874006092.jpg'
                },
                {
                    id: 3,
                    title: '消失的她',
                    subtitle: '悬疑犯罪',
                    category: 'movie',
                    rating: '8.1',
                    poster: 'https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2888684551.jpg'
                },
                {
                    id: 4,
                    title: '长安三万里',
                    subtitle: '动画历史',
                    category: 'movie',
                    rating: '8.9',
                    poster: 'https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2890263152.jpg'
                },
                {
                    id: 5,
                    title: '封神第一部',
                    subtitle: '奇幻神话',
                    category: 'movie',
                    rating: '8.0',
                    poster: 'https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2888682252.jpg'
                },
                {
                    id: 6,
                    title: '孤注一掷',
                    subtitle: '犯罪剧情',
                    category: 'movie',
                    rating: '7.6',
                    poster: 'https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2890462819.jpg'
                }
            ],
            bookItems: [
                {
                    id: 1,
                    title: '活着',
                    subtitle: '余华经典作品',
                    category: 'book',
                    rating: '9.4',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s1072305.jpg'
                },
                {
                    id: 2,
                    title: '百年孤独',
                    subtitle: '马尔克斯',
                    category: 'book',
                    rating: '9.3',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s29708471.jpg'
                },
                {
                    id: 3,
                    title: '追风筝的人',
                    subtitle: '卡勒德·胡赛尼',
                    category: 'book',
                    rating: '8.9',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s1727290.jpg'
                },
                {
                    id: 4,
                    title: '三体',
                    subtitle: '刘慈欣科幻',
                    category: 'book',
                    rating: '9.4',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s1045806.jpg'
                },
                {
                    id: 5,
                    title: '小王子',
                    subtitle: '圣埃克苏佩里',
                    category: 'book',
                    rating: '9.1',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s1232252.jpg'
                },
                {
                    id: 6,
                    title: '解忧杂货店',
                    subtitle: '东野圭吾',
                    category: 'book',
                    rating: '8.5',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s27264788.jpg'
                }
            ],
            musicItems: [
                {
                    id: 1,
                    title: '夜的第七章',
                    subtitle: '周杰伦专辑',
                    category: 'music',
                    rating: '9.2',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s1322317.jpg'
                },
                {
                    id: 2,
                    title: '范特西',
                    subtitle: '周杰伦',
                    category: 'music',
                    rating: '9.5',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s1322308.jpg'
                },
                {
                    id: 3,
                    title: '叶惠美',
                    subtitle: '周杰伦',
                    category: 'music',
                    rating: '9.4',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s1322313.jpg'
                },
                {
                    id: 4,
                    title: '七里香',
                    subtitle: '周杰伦',
                    category: 'music',
                    rating: '9.1',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s1322320.jpg'
                },
                {
                    id: 5,
                    title: '十一月的萧邦',
                    subtitle: '周杰伦',
                    category: 'music',
                    rating: '9.0',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s1322315.jpg'
                },
                {
                    id: 6,
                    title: '我很忙',
                    subtitle: '周杰伦',
                    category: 'music',
                    rating: '8.8',
                    poster: 'https://img9.doubanio.com/view/subject/s/public/s1322319.jpg'
                }
            ]
        }
    },
    created() {
        window.scrollTo(0, 0)
    },
    methods: {
        goToDetail(item) {
            if (item.category === 'movie') {
                this.$router.push({ name: 'movie' })
            } else if (item.category === 'book') {
                this.$router.push({ name: 'book' })
            } else {
                this.$router.push({ name: 'music' })
            }
        }
    }
}
</script>

<style lang="less">
#hotMore {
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
            color: rgba(255, 255, 255, 0.85);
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
                color: #333;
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
        
        .items-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            
            .item-card {
                width: calc(33.33% - 8px);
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
                    width: 100%;
                    padding-top: 140%;
                    
                    .poster-img {
                        position: absolute;
                        top: 0;
                        left: 0;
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
                            font-size: 11px;
                            font-weight: bold;
                        }
                    }
                }
                
                .item-info {
                    padding: 8px;
                    
                    .item-title {
                        font-size: 12px;
                        font-weight: 500;
                        color: #333;
                        margin: 0 0 2px 0;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                    }
                    
                    .item-subtitle {
                        font-size: 10px;
                        color: #999;
                        margin: 0;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                    }
                }
            }
        }
    }
}
</style>
