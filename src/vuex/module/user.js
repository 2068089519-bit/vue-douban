const state = {
    isLoggedIn: false,
    userInfo: {
        username: '',
        email: '',
        avatar: ''
    }
}

const mutations = {
    SET_LOGIN_STATUS(state, status) {
        state.isLoggedIn = status
    },
    SET_USER_INFO(state, userInfo) {
        state.userInfo = userInfo
    },
    LOGOUT(state) {
        state.isLoggedIn = false
        state.userInfo = {
            username: '',
            email: '',
            avatar: ''
        }
    }
}

const actions = {
    login({ commit }, userInfo) {
        commit('SET_USER_INFO', userInfo)
        commit('SET_LOGIN_STATUS', true)
        localStorage.setItem('userInfo', JSON.stringify(userInfo))
        localStorage.setItem('isLoggedIn', 'true')
    },
    logout({ commit }) {
        commit('LOGOUT')
        localStorage.removeItem('userInfo')
        localStorage.removeItem('isLoggedIn')
    },
    checkLogin({ commit }) {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
        const userInfo = localStorage.getItem('userInfo')
        if (isLoggedIn && userInfo) {
            commit('SET_LOGIN_STATUS', true)
            commit('SET_USER_INFO', JSON.parse(userInfo))
        }
    }
}

const getters = {
    isLoggedIn: state => state.isLoggedIn,
    userInfo: state => state.userInfo
}

export default {
    state,
    mutations,
    actions,
    getters
}
