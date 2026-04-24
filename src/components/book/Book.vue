<template>
    <div id="book">
        <div class="page-header">
            <div class="header-content">
                <h1 class="page-title">图书</h1>
                <p class="page-subtitle">阅读好书，遇见更好的自己</p>
            </div>
        </div>
        
        <div class="quick-categories">
            <div class="category-item">
                <div class="category-icon fiction"></div>
                <span class="category-name">小说文学</span>
            </div>
            <div class="category-item">
                <div class="category-icon tech"></div>
                <span class="category-name">科技经管</span>
            </div>
            <div class="category-item">
                <div class="category-icon life"></div>
                <span class="category-name">生活艺术</span>
            </div>
            <div class="category-item">
                <div class="category-icon children"></div>
                <span class="category-name">童书绘本</span>
            </div>
        </div>
        
        <loading :status="loading" />
        
        <div class="featured-books">
            <div class="section-header">
                <h2 class="section-title">本周热门书单</h2>
                <span class="section-more">全部 ›</span>
            </div>
            <div class="featured-list">
                <div class="featured-item" v-for="book in featuredBooks" :key="book.id">
                    <div class="book-cover">
                        <img :src="book.cover" :alt="book.title" class="cover-img" @error="handleImageError"/>
                        <div class="rating-badge" v-if="book.rating">
                            <span class="rating">{{ book.rating }}</span>
                        </div>
                    </div>
                    <div class="book-info">
                        <h3 class="book-title">{{ book.title }}</h3>
                        <p class="book-author">{{ book.author }}</p>
                        <p class="book-desc">{{ book.description }}</p>
                        <span class="book-tag" :style="{background: book.tagColor}">{{ book.tag }}</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">情感生活</h2>
                <span class="section-more" @click="toMore('情感')">全部 ›</span>
            </div>
            <base-carousel :value="emotion" @more='toMore("情感")' @toSignle="toSignle" />
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">励志成长</h2>
                <span class="section-more" @click="toMore('励志')">全部 ›</span>
            </div>
            <base-carousel :value="improvement" @more='toMore("励志")' @toSignle="toSignle" />
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">发现好图书</h2>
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
                featuredBooks: [
                    {
                        id: 1,
                        title: '活着',
                        author: '余华',
                        description: '讲述了一个人历经世间沧桑和磨难的一生，展现了生命的韧性。',
                        rating: '9.4',
                        tag: '文学经典',
                        tagColor: '#9f7860',
                        cover: 'https://img9.doubanio.com/view/subject/s/public/s1072305.jpg'
                    },
                    {
                        id: 2,
                        title: '百年孤独',
                        author: '加西亚·马尔克斯',
                        description: '魔幻现实主义的巅峰之作，讲述布恩迪亚家族七代人的传奇故事。',
                        rating: '9.3',
                        tag: '外国文学',
                        tagColor: '#9f7860',
                        cover: 'https://img9.doubanio.com/view/subject/s/public/s29708471.jpg'
                    }
                ],
                classfies: {
                    title: '分类浏览',
                    items: ['小说','爱情','历史','外国文学','青春','励志','随笔','传记','推理','旅行','奇幻','经管'],
                },
                finds: {
                    title: '发现好图书',
                    items: [
                        {id: '0', name: '小波看书', color: '#FFC46C', tag: '王小波'},
                        {id: '1', name: '村上春树周边', color: '#42BD56', tag: '村上春树'},
                        {id: '2', name: '爱情是种化学反应', color: '#4F9DED', tag: '爱情'},
                        {id: '3', name: '走进世界', color: '#CC3344', tag: '科幻'},
                        {id: '4', name: '和梦想一起遨游', color: '#2384E8', tag: '奇幻'},
                        {id: '5', name: '他们还写侦探小说', color: '#FF4055', tag: '推理'},
                        {id: '6', name: '我看过了许多美景', color: '#FFAC2D', tag: '旅行'},
                        {id: '7', name: '古时少年游', color: '#3BA94D', tag: '古代'},
                    ]
                }
            }
        },
        beforeCreate() {
            window.scrollTo(0, 0);
            this.$store.dispatch('bookTag', '情感').then(()=> {
                this.emotionLoad = true;
            });
            this.$store.dispatch('bookTag', '励志').then(()=> {
                this.improvementLoad = true;
            });
        },
        methods: {
            ...mapActions(['bookTag', 'bookId']),
            handleImageError(event) {
                event.target.src = '/static/preview/book.png';
            },
            toMore(tag) {
                this.$router.push({
                    name: 'bookMore',
                    query: {
                        type: 'more',
                        tag: tag
                    }
                });
            },
            toClass(tag) {
                this.$router.push({
                    name: 'bookClassfiy',
                    query: {
                        type: 'bookClass',
                        tag
                    }
                });
            },
            toSignle(id) {
                this.$router.push({
                    name: 'bookSubject',
                    query: {
                        id
                    }
                });
            }
        },
        computed: {
            ...mapState({
                emotion: state=> state.book.emotionBooks,
                improvement: state=> state.book.improvementBooks,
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
#book {
    background: linear-gradient(180deg, #faf6f3 0%, #f5fff6 100%);
    min-height: 100vh;
    padding-bottom: 30px;
    
    .page-header {
        background: linear-gradient(135deg, #8d6e63 0%, #6d4c41 100%);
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
            box-shadow: 0 4px 16px rgba(141, 110, 99, 0.12);
            cursor: pointer;
            transition: all 0.3s ease;
            
            &:hover {
                transform: translateY(-3px);
                box-shadow: 0 6px 24px rgba(141, 110, 99, 0.2);
            }
            
            .category-icon {
                width: 32px;
                height: 32px;
                border-radius: 10px;
                margin: 0 auto 8px;
                
                &.fiction {
                    background: linear-gradient(135deg, #8d6e63 0%, #6d4c41 100%);
                }
                
                &.tech {
                    background: linear-gradient(135deg, #607d8b 0%, #455a64 100%);
                }
                
                &.life {
                    background: linear-gradient(135deg, #43a047 0%, #388e3c 100%);
                }
                
                &.children {
                    background: linear-gradient(135deg, #ffb300 0%, #ff8f00 100%);
                }
            }
            
            .category-name {
                font-size: 11px;
                color: #424242;
                font-weight: 500;
            }
        }
    }
    
    .featured-books {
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
                    background: linear-gradient(180deg, #8d6e63 0%, #6d4c41 100%);
                    border-radius: 2px;
                }
            }
            
            .section-more {
                font-size: 13px;
                color: #8d6e63;
                cursor: pointer;
            }
        }
        
        .featured-list {
            display: flex;
            flex-direction: column;
            gap: 12px;
            
            .featured-item {
                display: flex;
                background: #fff;
                border-radius: 12px;
                padding: 12px;
                box-shadow: 0 2px 12px rgba(141, 110, 99, 0.08);
                cursor: pointer;
                transition: all 0.3s ease;
                
                &:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 20px rgba(141, 110, 99, 0.15);
                }
                
                .book-cover {
                    position: relative;
                    width: 80px;
                    flex-shrink: 0;
                    
                    .cover-img {
                        width: 80px;
                        height: 110px;
                        object-fit: cover;
                        background: #f0f0f0;
                        border-radius: 6px;
                    }
                    
                    .rating-badge {
                        position: absolute;
                        top: 6px;
                        right: 6px;
                        background: linear-gradient(135deg, #ffb300 0%, #ff8f00 100%);
                        padding: 2px 6px;
                        border-radius: 4px;
                        
                        .rating {
                            color: #fff;
                            font-size: 11px;
                            font-weight: bold;
                        }
                    }
                }
                
                .book-info {
                    flex: 1;
                    padding-left: 12px;
                    display: flex;
                    flex-direction: column;
                    
                    .book-title {
                        font-size: 15px;
                        font-weight: 500;
                        color: #424242;
                        margin: 0 0 4px 0;
                    }
                    
                    .book-author {
                        font-size: 12px;
                        color: #757575;
                        margin: 0 0 6px 0;
                    }
                    
                    .book-desc {
                        font-size: 12px;
                        color: #616161;
                        margin: 0 0 8px 0;
                        line-height: 1.5;
                        display: -webkit-box;
                        -webkit-line-clamp: 2;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                        flex: 1;
                    }
                    
                    .book-tag {
                        align-self: flex-start;
                        padding: 3px 10px;
                        font-size: 11px;
                        color: #fff;
                        border-radius: 10px;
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
                    background: linear-gradient(180deg, #8d6e63 0%, #6d4c41 100%);
                    border-radius: 2px;
                }
            }
            
            .section-more {
                font-size: 13px;
                color: #8d6e63;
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
