<template>
    <div id="movie">
        <div class="page-header">
            <div class="header-content">
                <h1 class="page-title">电影</h1>
                <p class="page-subtitle">发现好电影，分享好时光</p>
            </div>
        </div>
        
        <div class="quick-categories">
            <div class="category-item" @click="goToHot">
                <div class="category-icon hot"></div>
                <span class="category-name">影院热映</span>
            </div>
            <div class="category-item">
                <div class="category-icon top"></div>
                <span class="category-name">豆瓣Top250</span>
            </div>
            <div class="category-item">
                <div class="category-icon new"></div>
                <span class="category-name">最新上映</span>
            </div>
            <div class="category-item">
                <div class="category-icon classic"></div>
                <span class="category-name">经典回顾</span>
            </div>
        </div>
        
        <loading :status="loading" />
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">影院热映</h2>
                <span class="section-more" @click="toMore('movHot')">全部 ›</span>
            </div>
            <base-carousel :value="hot" @more='toMore("movHot")' @toSignle="toSignle" />
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">豆瓣Top250</h2>
                <span class="section-more" @click="toMore('movTop250')">全部 ›</span>
            </div>
            <base-carousel :value="top250" @more='toMore("movTop250")' @toSignle="toSignle" />
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">最新上映</h2>
                <span class="section-more" @click="toMore('movNew')">全部 ›</span>
            </div>
            <base-carousel :value="news" @more='toMore("movNew")' @toSignle="toSignle" />
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">发现好电影</h2>
            </div>
            <base-find :finds="finds" />
        </div>
        
        <div class="content-section">
            <div class="section-header">
                <h2 class="section-title">分类浏览</h2>
            </div>
            <base-classfiy :classfies="classfies" @toClass="toClass"/>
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
        beforeCreate() {
            window.scrollTo(0, 0);
            this.$store.dispatch('movHot').then(()=> {
                this.hotLoad = true;
            });
            this.$store.dispatch('movTop250').then(()=> {
                this.topLoad = true;
            });
            this.$store.dispatch('movNew').then(()=> {
                this.newLoad = true;
            });
        },  
        data() {
            return { 
                typeName:'',
                hotLoad: false,
                topLoad: false,
                newLoad: false,
                classfies: {
                    title: '分类浏览',
                    items: ['经典','冷门佳片','豆瓣高分','动作','喜剧','爱情','悬疑','恐怖','科幻','治愈','文艺','成长','动画','华语','欧美','韩国','日本',''],
                },
                finds: {
                    title: '发现好电影',
                    items: [
                        {id: '0', name: '同时入选IMDB250和豆瓣电影250的电影', color: '#FFC46C'},
                        {id: '1', name: '带你进入不正常的世界', color: '#42BD56'},
                        {id: '2', name: '用电【影】来祭奠逝去的岁月', color: '#4F9DED'},
                        {id: '3', name: '女孩们的故事【电影】', color: '#CC3344'},
                        {id: '4', name: '使用 App 【找电影】功能', color: '#42BD56'},
                        {id: '5', name: '科幻是未来的钥匙——科幻启示录【科幻题材】', color: '#FF4055'},
                        {id: '6', name: '美国生活面面观', color: '#FFAC2D'},
                        {id: '7', name: '2015终极期待', color: '#3BA94D'},
                        {id: '8', name: '经典韩国电影——收集100部', color: '#2384E8'},
                    ]
                }
            };
        },
        methods: {
            ...mapActions([
                'movHot',
                'movTop250',
                'movNew'
            ]),  
            goToHot() {
                this.$router.push({ name: 'hotMovies' });
            },
            toMore(typeName) { 
                this.$router.push({
                    name: 'movieMore',
                    query: {
                        type: 'more',
                        tag: typeName
                    } 
                })
            },
            toClass(tag) {
                this.$router.push({
                    name: 'movieMore',
                    query: {
                        type: 'classic',
                        tag
                    } 
                })
            },
            toSignle(id) {
                this.$router.push({
                    name: 'subject',
                    query: {
                        id
                    } 
                })
            }
        },
        computed: { 
            ...mapState({
                hot: state => state.movie.hot,
                top250: state => state.movie.top250,
                news: state => state.movie.news,
            }),
            loading() {
                if(this.hot.items.length) {
                    this.hot.items.length = 7;
                }
                if(this.top250.items.length) {
                    this.top250.items.length = 7;
                }
                if(this.news.items.length) {
                    this.news.items.length = 7;
                }

                return !(this.hotLoad&&this.topLoad&&this.newLoad 
                        && this.hot.items.length!=0 && this.top250.items.length!=0 && this.news.items.length!=0);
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
#movie {
    background: linear-gradient(180deg, #e3f2fd 0%, #f5fff6 100%);
    min-height: 100vh;
    padding-bottom: 30px;
    
    .page-header {
        background: linear-gradient(135deg, #2384e8 0%, #1a6bc4 100%);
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
            box-shadow: 0 4px 16px rgba(35, 132, 232, 0.15);
            cursor: pointer;
            transition: all 0.3s ease;
            
            &:hover {
                transform: translateY(-3px);
                box-shadow: 0 6px 24px rgba(35, 132, 232, 0.25);
            }
            
            .category-icon {
                width: 32px;
                height: 32px;
                border-radius: 10px;
                margin: 0 auto 8px;
                
                &.hot {
                    background: linear-gradient(135deg, #FF6B6B 0%, #EE5A5A 100%);
                }
                
                &.top {
                    background: linear-gradient(135deg, #FFB800 0%, #FF9500 100%);
                }
                
                &.new {
                    background: linear-gradient(135deg, #42BD56 0%, #3BA94D 100%);
                }
                
                &.classic {
                    background: linear-gradient(135deg, #9f7860 0%, #8a6352 100%);
                }
            }
            
            .category-name {
                font-size: 11px;
                color: #333;
                font-weight: 500;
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
                    background: linear-gradient(180deg, #2384e8 0%, #1a6bc4 100%);
                    border-radius: 2px;
                }
            }
            
            .section-more {
                font-size: 13px;
                color: #2384e8;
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
}
</style>
