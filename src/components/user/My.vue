<template>
    <div id="my">
        <div class="user-header" v-if="userInfo.username">
            <div class="user-avatar">
                <span class="avatar-text">{{ userInfo.username.charAt(0).toUpperCase() }}</span>
            </div>
            <div class="user-info">
                <h2 class="username">{{ userInfo.username }}</h2>
                <p class="email">{{ userInfo.email }}</p>
            </div>
            <button class="logout-btn" @click="handleLogout">退出</button>
        </div>
        
        <div class="menu-section">
            <div class="section-title">我的收藏</div>
            <div class="menu-grid">
                <div class="menu-item" @click="goTo('movie')">
                    <div class="item-icon movie"></div>
                    <span class="item-text">想看的电影</span>
                    <span class="item-count">{{ counts.movie }}</span>
                </div>
                <div class="menu-item" @click="goTo('book')">
                    <div class="item-icon book"></div>
                    <span class="item-text">想读的书</span>
                    <span class="item-count">{{ counts.book }}</span>
                </div>
                <div class="menu-item" @click="goTo('music')">
                    <div class="item-icon music"></div>
                    <span class="item-text">想听的音乐</span>
                    <span class="item-count">{{ counts.music }}</span>
                </div>
                <div class="menu-item">
                    <div class="item-icon review"></div>
                    <span class="item-text">我的评论</span>
                    <span class="item-count">{{ counts.review }}</span>
                </div>
            </div>
        </div>
        
        <div class="menu-section">
            <div class="section-title">常用功能</div>
            <div class="menu-list">
                <div class="menu-list-item" @click="goTo('movie')">
                    <div class="list-icon movie-icon"></div>
                    <span class="list-text">电影</span>
                    <span class="list-arrow">›</span>
                </div>
                <div class="menu-list-item" @click="goTo('book')">
                    <div class="list-icon book-icon"></div>
                    <span class="list-text">图书</span>
                    <span class="list-arrow">›</span>
                </div>
                <div class="menu-list-item" @click="goTo('music')">
                    <div class="list-icon music-icon"></div>
                    <span class="list-text">音乐</span>
                    <span class="list-arrow">›</span>
                </div>
            </div>
        </div>
        
        <div class="menu-section">
            <div class="section-title">设置</div>
            <div class="menu-list">
                <div class="menu-list-item">
                    <div class="list-icon settings-icon"></div>
                    <span class="list-text">账号设置</span>
                    <span class="list-arrow">›</span>
                </div>
                <div class="menu-list-item" @click="goToAbout">
                    <div class="list-icon about-icon"></div>
                    <span class="list-text">关于我们</span>
                    <span class="list-arrow">›</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
    data() {
        return {
            counts: {
                movie: 12,
                book: 8,
                music: 15,
                review: 3
            }
        }
    },
    computed: {
        ...mapGetters(['isLoggedIn', 'userInfo'])
    },
    created() {
        this.$store.dispatch('checkLogin')
        if (!this.isLoggedIn) {
            this.$router.push('/login')
        }
    },
    methods: {
        ...mapActions(['logout']),
        handleLogout() {
            this.logout()
            this.$router.push('/login')
        },
        goTo(route) {
            this.$router.push({ name: route })
        },
        goToAbout() {
            this.$router.push({ name: 'about' })
        }
    }
}
</script>

<style lang="less" scoped>
#my {
    min-height: 100vh;
    background: #f5f5f5;
    padding-bottom: 20px;
    
    .user-header {
        background: linear-gradient(135deg, #42BD56 0%, #3BA94D 100%);
        padding: 30px 18px;
        display: flex;
        align-items: center;
        position: relative;
        
        .user-avatar {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 16px;
            
            .avatar-text {
                font-size: 28px;
                color: #fff;
                font-weight: bold;
            }
        }
        
        .user-info {
            flex: 1;
            
            .username {
                font-size: 18px;
                color: #fff;
                margin: 0 0 4px 0;
                font-weight: 500;
            }
            
            .email {
                font-size: 13px;
                color: rgba(255, 255, 255, 0.8);
                margin: 0;
            }
        }
        
        .logout-btn {
            padding: 8px 16px;
            background: rgba(255, 255, 255, 0.2);
            border: 1px solid rgba(255, 255, 255, 0.5);
            border-radius: 20px;
            color: #fff;
            font-size: 13px;
            cursor: pointer;
            transition: all 0.3s ease;
            
            &:hover {
                background: rgba(255, 255, 255, 0.3);
            }
        }
    }
    
    .menu-section {
        margin-top: 12px;
        background: #fff;
        
        .section-title {
            padding: 12px 18px;
            font-size: 14px;
            color: #666;
            background: #f5f5f5;
        }
        
        .menu-grid {
            display: flex;
            flex-wrap: wrap;
            padding: 10px 0;
            
            .menu-item {
                width: 25%;
                display: flex;
                flex-direction: column;
                align-items: center;
                padding: 12px 0;
                cursor: pointer;
                transition: background 0.3s ease;
                
                &:hover {
                    background: #f9f9f9;
                }
                
                .item-icon {
                    width: 40px;
                    height: 40px;
                    border-radius: 12px;
                    margin-bottom: 8px;
                    
                    &.movie {
                        background: linear-gradient(135deg, #2384e8 0%, #1a6bc4 100%);
                    }
                    
                    &.book {
                        background: linear-gradient(135deg, #9f7860 0%, #8a6352 100%);
                    }
                    
                    &.music {
                        background: linear-gradient(135deg, #E4A813 0%, #c48e0f 100%);
                    }
                    
                    &.review {
                        background: linear-gradient(135deg, #42BD56 0%, #3BA94D 100%);
                    }
                }
                
                .item-text {
                    font-size: 13px;
                    color: #333;
                    margin-bottom: 4px;
                }
                
                .item-count {
                    font-size: 12px;
                    color: #999;
                }
            }
        }
        
        .menu-list {
            .menu-list-item {
                display: flex;
                align-items: center;
                padding: 14px 18px;
                border-bottom: 1px solid #f0f0f0;
                cursor: pointer;
                transition: background 0.3s ease;
                
                &:last-child {
                    border-bottom: none;
                }
                
                &:hover {
                    background: #f9f9f9;
                }
                
                .list-icon {
                    width: 32px;
                    height: 32px;
                    border-radius: 8px;
                    margin-right: 12px;
                    
                    &.movie-icon {
                        background: linear-gradient(135deg, #2384e8 0%, #1a6bc4 100%);
                    }
                    
                    &.book-icon {
                        background: linear-gradient(135deg, #9f7860 0%, #8a6352 100%);
                    }
                    
                    &.music-icon {
                        background: linear-gradient(135deg, #E4A813 0%, #c48e0f 100%);
                    }
                    
                    &.settings-icon {
                        background: linear-gradient(135deg, #666 0%, #444 100%);
                    }
                    
                    &.about-icon {
                        background: linear-gradient(135deg, #42BD56 0%, #3BA94D 100%);
                    }
                }
                
                .list-text {
                    flex: 1;
                    font-size: 15px;
                    color: #333;
                }
                
                .list-arrow {
                    font-size: 20px;
                    color: #ccc;
                }
            }
        }
    }
}
</style>
