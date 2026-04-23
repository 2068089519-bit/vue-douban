<template>
    <div id="app">
        <header id="top-bar" v-show="!showSearch">
            <div class="left-section">
                <router-link v-if="!isLoggedIn" to='/login' class="login-btn">登录</router-link>
                <router-link v-else to='/my' class="my-btn">
                    <span class="my-icon">{{ userInfo.username ? userInfo.username.charAt(0).toUpperCase() : '我' }}</span>
                </router-link>
                <router-link to='/' class="logo"></router-link>
            </div>
            <div class="search-section" @click="showSearchBar">
                <span class="search-icon"></span>
                <span class="search-placeholder">搜索电影、图书、音乐</span>
            </div>
            <nav class="nav-section">
                <router-link to='/movie' class='nav-item' :class="{ active: $route.name === 'movie' }">电影</router-link>
                <router-link to='/book' class='nav-item' :class="{ active: $route.name === 'book' }">图书</router-link>
                <router-link to='/music' class='nav-item' :class="{ active: $route.name === 'music' }">音乐</router-link>
                <router-link to='/my' class='nav-item' :class="{ active: $route.name === 'my' }">我的</router-link>
            </nav>
        </header>
        
        <div class="search-bar" v-show="showSearch">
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
            <button class="cancel-btn" @click="hideSearchBar">取消</button>
        </div>
        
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
    },
    methods: {
        ...mapActions(['checkLogin']),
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
        padding: 8px 12px; 
        background: linear-gradient(135deg, #42BD56 0%, #3BA94D 100%);
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(255, 255, 255, 0.2);
        position: fixed;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        z-index: 100;
        
        .left-section {
            display: flex;
            align-items: center;
            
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
        
        .search-section {
            flex: 1;
            max-width: 200px;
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
        
        .nav-section {
            display: flex;
            align-items: center;
            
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
    
    .search-bar {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 50px;
        background: linear-gradient(135deg, #42BD56 0%, #3BA94D 100%);
        display: flex;
        align-items: center;
        padding: 8px 12px;
        z-index: 200;
        max-width: 540px;
        margin: 0 auto;
        left: 50%;
        transform: translateX(-50%);
        
        .search-input-wrapper {
            flex: 1;
            height: 34px;
            background: #fff;
            border-radius: 17px;
            display: flex;
            align-items: center;
            padding: 0 12px;
            margin-right: 10px;
            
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
                width: 20px;
                height: 20px;
                border-radius: 50%;
                background: #ccc;
                color: #fff;
                font-size: 14px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
            }
        }
        
        .cancel-btn {
            padding: 6px 0;
            background: transparent;
            border: none;
            color: #fff;
            font-size: 14px;
            cursor: pointer;
        }
    }
    
    .view {
        overflow: hidden;
    }
}
</style>
