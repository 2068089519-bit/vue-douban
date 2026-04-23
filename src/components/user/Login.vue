<template>
    <div id="login">
        <header class="login-header">
            <router-link to="/" class="back-btn">
                <span class="icon-arrow">←</span>
            </router-link>
            <h1>{{ isLogin ? '登录' : '注册' }}豆瓣</h1>
        </header>
        <div class="login-container">
            <div class="logo-section">
                <div class="logo"></div>
                <p class="slogan">记录生活，发现美好</p>
            </div>
            <form class="login-form" @submit.prevent="handleSubmit">
                <div class="form-group" v-if="!isLogin">
                    <input 
                        type="text" 
                        v-model="form.username" 
                        placeholder="请输入用户名"
                        class="form-input"
                        required
                    />
                </div>
                <div class="form-group">
                    <input 
                        type="email" 
                        v-model="form.email" 
                        placeholder="请输入邮箱"
                        class="form-input"
                        required
                    />
                </div>
                <div class="form-group">
                    <input 
                        type="password" 
                        v-model="form.password" 
                        placeholder="请输入密码"
                        class="form-input"
                        required
                    />
                </div>
                <div class="form-group" v-if="!isLogin">
                    <input 
                        type="password" 
                        v-model="form.confirmPassword" 
                        placeholder="请确认密码"
                        class="form-input"
                        required
                    />
                </div>
                <button type="submit" class="submit-btn">
                    {{ isLogin ? '登录' : '注册' }}
                </button>
                <p class="error-message" v-if="errorMessage">{{ errorMessage }}</p>
            </form>
            <div class="switch-section">
                <span class="text">{{ isLogin ? '还没有账号？' : '已有账号？' }}</span>
                <span class="switch-btn" @click="switchMode">
                    {{ isLogin ? '立即注册' : '立即登录' }}
                </span>
            </div>
            <div class="other-login">
                <p class="title">其他登录方式</p>
                <div class="login-methods">
                    <div class="method">
                        <div class="icon wechat"></div>
                        <span>微信</span>
                    </div>
                    <div class="method">
                        <div class="icon qq"></div>
                        <span>QQ</span>
                    </div>
                    <div class="method">
                        <div class="icon weibo"></div>
                        <span>微博</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'

export default {
    data() {
        return {
            isLogin: true,
            form: {
                username: '',
                email: '',
                password: '',
                confirmPassword: ''
            },
            errorMessage: ''
        }
    },
    computed: {
        ...mapGetters(['isLoggedIn', 'userInfo'])
    },
    watch: {
        isLoggedIn(val) {
            if (val) {
                this.$router.push('/')
            }
        }
    },
    created() {
        this.$store.dispatch('checkLogin')
    },
    methods: {
        ...mapActions(['login']),
        switchMode() {
            this.isLogin = !this.isLogin
            this.errorMessage = ''
            this.form = {
                username: '',
                email: '',
                password: '',
                confirmPassword: ''
            }
        },
        handleSubmit() {
            this.errorMessage = ''
            
            if (this.isLogin) {
                if (!this.form.email || !this.form.password) {
                    this.errorMessage = '请填写邮箱和密码'
                    return
                }
                this.doLogin()
            } else {
                if (!this.form.username || !this.form.email || !this.form.password || !this.form.confirmPassword) {
                    this.errorMessage = '请填写所有字段'
                    return
                }
                if (this.form.password !== this.form.confirmPassword) {
                    this.errorMessage = '两次密码输入不一致'
                    return
                }
                this.doRegister()
            }
        },
        doLogin() {
            const userInfo = {
                username: this.form.email.split('@')[0],
                email: this.form.email,
                avatar: ''
            }
            this.login(userInfo)
            this.$router.push('/')
        },
        doRegister() {
            const userInfo = {
                username: this.form.username,
                email: this.form.email,
                avatar: ''
            }
            this.login(userInfo)
            this.$router.push('/')
        }
    }
}
</script>

<style lang="less" scoped>
#login {
    min-height: 100vh;
    background: linear-gradient(135deg, #42BD56 0%, #3BA94D 50%, #2E8B57 100%);
    padding-top: 50px;
    
    .login-header {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 50px;
        background: rgba(255, 255, 255, 0.95);
        display: flex;
        align-items: center;
        padding: 0 18px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        z-index: 100;
        
        .back-btn {
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            text-decoration: none;
            
            .icon-arrow {
                font-size: 24px;
                color: #42BD56;
                font-weight: bold;
            }
        }
        
        h1 {
            flex: 1;
            text-align: center;
            font-size: 18px;
            font-weight: 500;
            color: #333;
            margin: 0;
            padding-right: 30px;
        }
    }
    
    .login-container {
        max-width: 400px;
        margin: 0 auto;
        padding: 40px 20px;
        
        .logo-section {
            text-align: center;
            margin-bottom: 40px;
            
            .logo {
                width: 80px;
                height: 80px;
                background: url(/static/img/logo.png) no-repeat center;
                background-size: contain;
                margin: 0 auto 16px;
                border-radius: 20px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
            }
            
            .slogan {
                color: rgba(255, 255, 255, 0.9);
                font-size: 14px;
            }
        }
        
        .login-form {
            background: #fff;
            border-radius: 16px;
            padding: 30px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
            
            .form-group {
                margin-bottom: 20px;
                
                .form-input {
                    width: 100%;
                    height: 48px;
                    padding: 0 16px;
                    font-size: 15px;
                    border: 1px solid #e0e0e0;
                    border-radius: 8px;
                    box-sizing: border-box;
                    transition: all 0.3s ease;
                    
                    &:focus {
                        outline: none;
                        border-color: #42BD56;
                        box-shadow: 0 0 0 3px rgba(66, 189, 86, 0.1);
                    }
                    
                    &::placeholder {
                        color: #aaa;
                    }
                }
            }
            
            .submit-btn {
                width: 100%;
                height: 48px;
                background: linear-gradient(135deg, #42BD56 0%, #3BA94D 100%);
                color: #fff;
                font-size: 16px;
                font-weight: 500;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 4px 12px rgba(66, 189, 86, 0.4);
                
                &:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 16px rgba(66, 189, 86, 0.5);
                }
                
                &:active {
                    transform: translateY(0);
                }
            }
            
            .error-message {
                color: #e74c3c;
                font-size: 13px;
                margin-top: 12px;
                text-align: center;
            }
        }
        
        .switch-section {
            text-align: center;
            margin-top: 24px;
            
            .text {
                color: rgba(255, 255, 255, 0.8);
                font-size: 14px;
            }
            
            .switch-btn {
                color: #fff;
                font-size: 14px;
                font-weight: 500;
                cursor: pointer;
                margin-left: 4px;
                text-decoration: underline;
                
                &:hover {
                    color: #d4f5d8;
                }
            }
        }
        
        .other-login {
            margin-top: 40px;
            
            .title {
                text-align: center;
                color: rgba(255, 255, 255, 0.7);
                font-size: 13px;
                margin-bottom: 16px;
                position: relative;
                
                &::before,
                &::after {
                    content: '';
                    position: absolute;
                    top: 50%;
                    width: 30%;
                    height: 1px;
                    background: rgba(255, 255, 255, 0.3);
                }
                
                &::before {
                    left: 0;
                }
                
                &::after {
                    right: 0;
                }
            }
            
            .login-methods {
                display: flex;
                justify-content: center;
                gap: 30px;
                
                .method {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    cursor: pointer;
                    
                    .icon {
                        width: 44px;
                        height: 44px;
                        border-radius: 50%;
                        margin-bottom: 8px;
                        transition: transform 0.3s ease;
                        
                        &.wechat {
                            background: #07c160;
                        }
                        
                        &.qq {
                            background: #12b7f5;
                        }
                        
                        &.weibo {
                            background: #e6162d;
                        }
                    }
                    
                    span {
                        color: rgba(255, 255, 255, 0.8);
                        font-size: 12px;
                    }
                    
                    &:hover .icon {
                        transform: scale(1.1);
                    }
                }
            }
        }
    }
}
</style>
