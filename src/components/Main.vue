<template>
    <div id="app">
        <header id="top-bar">
            <div class="top-bar-inner" :class="{ 'search-active': showSearch }">
                <div class="left-section" v-show="!showSearch">
                    <router-link v-if="!isLoggedIn" to='/login' class="login-btn">登录</router-link>
                    <router-link v-else to='/my' class="my-btn">
                        <span class="my-icon">{{ userInfo.username ? userInfo.username.charAt(0).toUpperCase() : '我' }}</span>
                    </router-link>
                    <router-link to='/' class="logo"></router-link>
                </div>
                
                <div class="search-wrapper" :class="{ expanded: showSearch }">
                    <div class="search-section" @click="showSearchBar" v-show="!showSearch">
                        <span class="search-icon"></span>
                        <span class="search-placeholder">搜索电影、图书、音乐</span>
                    </div>
                    
                    <div class="search-input-section" v-show="showSearch">
                        <button class="back-btn" @click="hideSearchBar">
                            <span class="arrow">←</span>
                        </button>
                        <div class="search-input-wrapper">
                            <span class="search-input-icon"></span>
                            <input 
                                type="text" 
                                v-model="searchText" 
                                placeholder="搜索电影、图书、音乐"
                                @keyup.enter="doSearch"
                                ref="searchInput"
                                autofocus
                            />
                            <span v-if="searchText" class="clear-btn" @click="searchText = ''">×</span>
                        </div>
                        <button class="search-btn" @click="doSearch" v-if="searchText.trim()">搜索</button>
                    </div>
                </div>
                
                <nav class="nav-section" v-show="!showSearch">
                    <router-link to='/movie' class='nav-item' :class="{ active: $route.name === 'movie' }">电影</router-link>
                    <router-link to='/book' class='nav-item' :class="{ active: $route.name === 'book' }">图书</router-link>
                    <router-link to='/music' class='nav-item' :class="{ active: $route.name === 'music' }">音乐</router-link>
                    <router-link to='/my' class='nav-item' :class="{ active: $route.name === 'my' }">我的</router-link>
                </nav>
            </div>
        </header>
        
        <router-view class="view" />
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
    data() {
        return {
          showSearch: false,
          searchText: ''
        }
    },
    computed: {
        ...mapGetters(['isLoggedIn', 'userInfo'])
    },
    created() {
        this.$store.dispatch('checkLogin')
        this.preloadData()
    },
    methods: {
        ...mapActions(['checkLogin']),
        preloadData() {
            this.$store.dispatch('movHot')
            this.$store.dispatch('movTop250')
            this.$store.dispatch('bookTag', '情感')
            this.$store.dispatch('musicTag', '经典')
        },
        showSearchBar() {
            this.showSearch = true
            this.$nextTick(() => {
                if (this.$refs.searchInput) {
                    this.$refs.searchInput.focus()
                }
            })
        },
        hideSearchBar() {
            this.showSearch = false
            this.searchText = ''
        },
        doSearch() {
            if (this.searchText.trim()) {
                this.$router.push({
                    name: 'result',
                    query: {
                        search: this.searchText.trim()
                    }
                })
                this.hideSearchBar()
            }
        }
    }
}
</script>

<style lang='less'>
#app {
    padding-top: 50px;
    
    #top-bar {
        width: 100%;
        max-width: 540px;
        margin: 0 auto;
        height: 50px; 
        background: linear-gradient(135deg, #42BD56 0%, #3BA94D 100%);
        box-sizing: border-box;
        position: fixed;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        z-index: 100;
        transition: height 0.3s ease;
        
        .top-bar-inner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 100%;
            padding: 8px 12px;
            transition: all 0.3s ease;
            
            &.search-active {
                padding: 8px 12px;
            }
        }
        
        .left-section {
            display: flex;
            align-items: center;
            flex-shrink: 0;
            
            .login-btn {
                padding: 6px 14px;
                background: rgba(255, 255, 255, 0.2);
                border: 1px solid rgba(255, 255, 255, 0.5);
                border-radius: 16px;
                color: #fff;
                font-size: 13px;
                text-decoration: none;
                margin-right: 10px;
                transition: all 0.3s ease;
                
                &:hover {
                    background: rgba(255, 255, 255, 0.3);
                }
            }
            
            .my-btn {
                width: 28px;
                height: 28px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                display: flex;
                align-items: center;
                justify-content: center;
                margin-right: 10px;
                text-decoration: none;
                
                .my-icon {
                    color: #fff;
                    font-size: 14px;
                    font-weight: bold;
                }
            }
            
            .logo {
                width: 46px;
                height: 22px;
                background: url(/static/img/index.png) no-repeat;
                background-size: contain; 
                filter: brightness(0) invert(1);
            }
        }
        
        .search-wrapper {
            flex: 1;
            transition: all 0.3s ease;
            
            &.expanded {
                flex: 1;
            }
            
            .search-section {
                height: 32px;
                margin: 0 12px;
                background: rgba(255, 255, 255, 0.9);
                border-radius: 16px;
                display: flex;
                align-items: center;
                padding: 0 12px;
                cursor: pointer;
                transition: all 0.3s ease;
                
                &:hover {
                    background: #fff;
                }
                
                .search-icon {
                    width: 16px;
                    height: 16px;
                    background: url(/static/img/search2.png) no-repeat center;
                    background-size: contain;
                    margin-right: 8px;
                    opacity: 0.6;
                }
                
                .search-placeholder {
                    font-size: 13px;
                    color: #999;
                }
            }
            
            .search-input-section {
                display: flex;
                align-items: center;
                gap: 8px;
                
                .back-btn {
                    width: 32px;
                    height: 32px;
                    background: rgba(255, 255, 255, 0.2);
                    border: none;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    padding: 0;
                    
                    .arrow {
                        font-size: 18px;
                        color: #fff;
                        font-weight: bold;
                    }
                }
                
                .search-input-wrapper {
                    flex: 1;
                    height: 34px;
                    background: #fff;
                    border-radius: 17px;
                    display: flex;
                    align-items: center;
                    padding: 0 12px;
                    
                    .search-input-icon {
                        width: 16px;
                        height: 16px;
                        background: url(/static/img/search2.png) no-repeat center;
                        background-size: contain;
                        margin-right: 8px;
                        opacity: 0.5;
                    }
                    
                    input {
                        flex: 1;
                        height: 100%;
                        border: none;
                        background: transparent;
                        font-size: 14px;
                        color: #333;
                        outline: none;
                        
                        &::placeholder {
                            color: #999;
                        }
                    }
                    
                    .clear-btn {
                        width: 18px;
                        height: 18px;
                        border-radius: 50%;
                        background: #ccc;
                        color: #fff;
                        font-size: 12px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        cursor: pointer;
                        line-height: 1;
                    }
                }
                
                .search-btn {
                    padding: 6px 14px;
                    background: rgba(255, 255, 255, 0.2);
                    border: 1px solid rgba(255, 255, 255, 0.5);
                    border-radius: 16px;
                    color: #fff;
                    font-size: 13px;
                    cursor: pointer;
                    white-space: nowrap;
                    
                    &:hover {
                        background: rgba(255, 255, 255, 0.3);
                    }
                }
            }
        }
        
        .nav-section {
            display: flex;
            align-items: center;
            flex-shrink: 0;
            
            .nav-item {
                font-size: 14px;
                color: rgba(255, 255, 255, 0.85);
                text-decoration: none;
                margin-left: 14px;
                padding: 4px 0;
                position: relative;
                transition: color 0.3s ease;
                
                &.active {
                    color: #fff;
                    font-weight: 500;
                }
                
                &.active::after {
                    content: '';
                    position: absolute;
                    bottom: -2px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 20px;
                    height: 3px;
                    background: #fff;
                    border-radius: 2px;
                }
                
                &:hover {
                    color: #fff;
                }
            }
        }
    }
    
    .view {
        overflow: hidden;
    }
}
</style>
