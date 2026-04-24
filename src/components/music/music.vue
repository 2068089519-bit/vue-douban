<template>
    <div id="music">
        <div class="page-header">
            <div class="header-content">
                <h1 class="page-title">音乐</h1>
                <p class="page-subtitle">聆听好音乐，发现好声音</p>
            </div>
        </div>
        
        <div class="quick-categories">
            <div class="category-item">
                <div class="category-icon pop"></div>
                <span class="category-name">流行音乐</span>
            </div>
            <div class="category-item">
                <div class="category-icon rock"></div>
                <span class="category-name">摇滚民谣</span>
            </div>
            <div class="category-item">
                <div class="category-icon classical"></div>
                <span class="category-name">古典爵士</span>
            </div>
            <div class="category-item">
                <div class="category-icon indie"></div>
                <span class="category-name">独立电子</span>
            </div>
        </div>
        
        <loading :status="loading" />
        
        <div class="featured-music">
            <div class="section-header">
                <h2 class="section-title">本周热门专辑</h2>
                <span class="section-more">全部 ›</span>
            </div>
            <div class="album-grid">
                <div class="album-card" v-for="album in featuredAlbums" :key="album.id">
                    <div class="album-cover">
                        <img :src="album.cover" :alt="album.title" class="cover-img" @error="handleImageError"/>
                        <div class="play-overlay">
                            <span class="play-icon">▶</span>
                        </div>
                        <div class="rating-badge" v-if="album.rating">
                            <span class="rating">{{ album.rating }}</span>
                        </div>
                    </div>
                    <div class="album-info">
                        <h3 class="album-title">{{ album.title }}</h3>
                        <p class="album-artist">{{ album.artist }}</p>
                        <span class="album-tag" :style="{background: album.tagColor}">{{ album.tag }}</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">经典音乐</h2>
                <span class="section-more" @click="toMore('经典')">全部 ›</span>
            </div>
            <base-carousel :value="emotion" @more='toMore("经典")' @toSignle="toSignle" />
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">粤语金曲</h2>
                <span class="section-more" @click="toMore('粤语')">全部 ›</span>
            </div>
            <base-carousel :value="improvement" @more='toMore("粤语")' @toSignle="toSignle" />
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">发现好音乐</h2>
            </div>
            <base-find :finds="finds" @toClass="toClass" />
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">分类浏览</h2>
            </div>
            <base-classfiy :classfies="classfies" @toClass="toClass" />
        </div>
        
        <BaseFooter />
    </div>
</template>

<script>
    import Loading from '../base/BaseLoading.vue'
    import BaseCarousel from '../base/BaseCarousel.vue'
    import BaseFind from '../base/BaseFind.vue'
    import BaseClassfiy from '../base/BaseClassfiy.vue'
    import BaseFooter from '../base/BaseFooter.vue'
    import { mapState, mapActions } from 'vuex'

    export default {
        data() {
            return {
                emotionLoad: false,
                improvementLoad: false,
                featuredAlbums: [
                    {
                        id: 1,
                        title: '夜的第七章',
                        artist: '周杰伦',
                        rating: '9.2',
                        tag: '华语流行',
                        tagColor: '#E4A813',
                        cover: 'https://img9.doubanio.com/view/subject/s/public/s1322317.jpg'
                    },
                    {
                        id: 2,
                        title: '范特西',
                        artist: '周杰伦',
                        rating: '9.5',
                        tag: '经典专辑',
                        tagColor: '#E4A813',
                        cover: 'https://img9.doubanio.com/view/subject/s/public/s1322308.jpg'
                    },
                    {
                        id: 3,
                        title: '叶惠美',
                        artist: '周杰伦',
                        rating: '9.4',
                        tag: '华语金曲',
                        tagColor: '#E4A813',
                        cover: 'https://img9.doubanio.com/view/subject/s/public/s1322313.jpg'
                    },
                    {
                        id: 4,
                        title: '七里香',
                        artist: '周杰伦',
                        rating: '9.1',
                        tag: '流行经典',
                        tagColor: '#E4A813',
                        cover: 'https://img9.doubanio.com/view/subject/s/public/s1322320.jpg'
                    }
                ],
                classfies: {
                    title: '分类浏览',
                    items: ['流行','摇滚','民谣','独立','华语','欧美','日本','韩国'],
                },
                finds: {
                    title: '发现好音乐',
                    items: [
                        {id: '0', name: '当我们听爵士乐，我们在听什么', color: '#FFC46C', tag: '爵士'},
                        {id: '1', name: '如果你也喜欢日本的樱花', color: '#42BD56', tag: '日本'},
                        {id: '2', name: 'someone like you', color: '#4F9DED', tag: '欧美'},
                        {id: '3', name: '走进粤语', color: '#CC3344', tag: '粤语'},
                        {id: '4', name: '你知道Eason吗', color: '#2384E8', tag: '陈奕迅'},
                        {id: '5', name: '他们还唱民谣', color: '#FF4055', tag: '民谣'},
                        {id: '6', name: '我们都爱摇滚，年轻要任性', color: '#FFAC2D', tag: '摇滚'},
                    ]
                }
            }
        },
        beforeCreate() {
            window.scrollTo(0, 0);
            this.$store.dispatch('musicTag', '经典').then(()=> {
                this.emotionLoad = true;
            });
            this.$store.dispatch('musicTag', '粤语').then(()=> {
                this.improvementLoad = true;
            });
        },
        methods: {
            ...mapActions(['musicTag', 'musicId']),
            handleImageError(event) {
                event.target.src = '/static/preview/music.png';
            },
            toMore(tag) {
                this.$router.push({
                    name: 'musicMore',
                    query: {
                        type: 'music',
                        tag: tag
                    }
                });
            },
            toClass(tag) {
                this.$router.push({
                    name: 'musicClassfiy',
                    query: {
                        type: 'musicClass',
                        tag
                    }
                });
            },
            toSignle(id) {
                this.$router.push({
                    name: 'musicSubject',
                    query: {
                        id
                    }
                });
            }
        },
        computed: {
            ...mapState({
                emotion: state=> state.music.emotionMusics,
                improvement: state=> state.music.improvementMusics,
            }),
            loading() {
                if(this.emotion.items.length) {
                    this.emotion.items.length = 7;
                }
                if(this.improvement.items.length) {
                    this.improvement.items.length = 7;
                }
                return false;
            }
        },
        components: {
            BaseCarousel,
            BaseClassfiy,
            BaseFind,
            BaseFooter,
            Loading,
        }
    }
</script>

<style lang="less">
#music {
    background: linear-gradient(180deg, #fff8e1 0%, #f5fff6 100%);
    min-height: 100vh;
    padding-bottom: 30px;
    
    .page-header {
        background: linear-gradient(135deg, #ffb300 0%, #ff8f00 100%);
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
    
    .quick-categories {
        display: flex;
        padding: 16px 12px;
        gap: 10px;
        margin-top: -16px;
        position: relative;
        z-index: 10;
        
        .category-item {
            flex: 1;
            background: #fff;
            border-radius: 12px;
            padding: 12px 6px;
            text-align: center;
            box-shadow: 0 4px 16px rgba(255, 179, 0, 0.12);
            cursor: pointer;
            transition: all 0.3s ease;
            
            &:hover {
                transform: translateY(-3px);
                box-shadow: 0 6px 24px rgba(255, 179, 0, 0.2);
            }
            
            .category-icon {
                width: 32px;
                height: 32px;
                border-radius: 10px;
                margin: 0 auto 8px;
                
                &.pop {
                    background: linear-gradient(135deg, #ffb300 0%, #ff8f00 100%);
                }
                
                &.rock {
                    background: linear-gradient(135deg, #ef5350 0%, #e53935 100%);
                }
                
                &.classical {
                    background: linear-gradient(135deg, #8d6e63 0%, #6d4c41 100%);
                }
                
                &.indie {
                    background: linear-gradient(135deg, #43a047 0%, #388e3c 100%);
                }
            }
            
            .category-name {
                font-size: 11px;
                color: #424242;
                font-weight: 500;
            }
        }
    }
    
    .featured-music {
        padding: 0 18px;
        margin-top: 20px;
        
        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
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
                    background: linear-gradient(180deg, #ffb300 0%, #ff8f00 100%);
                    border-radius: 2px;
                }
            }
            
            .section-more {
                font-size: 13px;
                color: #ffb300;
                cursor: pointer;
            }
        }
        
        .album-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            
            .album-card {
                width: calc(50% - 6px);
                background: #fff;
                border-radius: 12px;
                overflow: hidden;
                box-shadow: 0 2px 12px rgba(255, 179, 0, 0.08);
                cursor: pointer;
                transition: all 0.3s ease;
                
                &:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 20px rgba(255, 179, 0, 0.15);
                    
                    .play-overlay {
                        opacity: 1;
                    }
                }
                
                .album-cover {
                    position: relative;
                    width: 100%;
                    padding-top: 100%;
                    
                    .cover-img {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        background: #f0f0f0;
                    }
                    
                    .play-overlay {
                        position: absolute;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        background: rgba(0, 0, 0, 0.3);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        opacity: 0;
                        transition: opacity 0.3s ease;
                        
                        .play-icon {
                            width: 48px;
                            height: 48px;
                            border-radius: 50%;
                            background: rgba(255, 255, 255, 0.9);
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            font-size: 20px;
                            color: #ffb300;
                            padding-left: 4px;
                        }
                    }
                    
                    .rating-badge {
                        position: absolute;
                        top: 8px;
                        right: 8px;
                        background: linear-gradient(135deg, #ffb300 0%, #ff8f00 100%);
                        padding: 2px 6px;
                        border-radius: 4px;
                        z-index: 1;
                        
                        .rating {
                            color: #fff;
                            font-size: 11px;
                            font-weight: bold;
                        }
                    }
                }
                
                .album-info {
                    padding: 10px;
                    
                    .album-title {
                        font-size: 14px;
                        font-weight: 500;
                        color: #424242;
                        margin: 0 0 2px 0;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                    }
                    
                    .album-artist {
                        font-size: 12px;
                        color: #757575;
                        margin: 0 0 6px 0;
                    }
                    
                    .album-tag {
                        display: inline-block;
                        padding: 2px 8px;
                        font-size: 10px;
                        color: #fff;
                        border-radius: 8px;
                    }
                }
            }
        }
    }
    
    .content-section {
        padding: 0 18px;
        margin-top: 20px;
        
        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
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
                    background: linear-gradient(180deg, #ffb300 0%, #ff8f00 100%);
                    border-radius: 2px;
                }
            }
            
            .section-more {
                font-size: 13px;
                color: #ffb300;
                cursor: pointer;
            }
        }
    }
    
    h1 {
        height: 24px;
        line-height: 24px;
        font-size: 1.7rem;
        font-weight: 500;
    }
    
    .find ul {
        width: 700px;
        li {
            font-size: 1.4rem;
        }
    }
}
</style>
