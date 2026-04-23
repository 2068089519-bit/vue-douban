import vue from 'vue';
import qs from 'qs';
import ajax from 'axios';

const MOV_FIND_BY_TAG = 'MOV_FIND_BY_TAG'; // 电影标签搜索
const MOV_FIND_BY_NAME = 'MOV_FIND_BY_NAME'; // 搜索
const MOV_HOT = 'MOV_HOT';  // 近期热映榜
const MOV_TOP250 = 'MOV_TOP250';  // top250
const MOV_NEW = 'MOV_NEW';  // 新片榜

const MOV_INFO = 'MOV_INFO';  // 电影条目
const MOV_INFO_PHOTO = 'MOV_INFO_PHOTO';  // 电影剧照
const MOV_ACTOR = 'MOV_ACTOR';  // 电影演员详细信息

const getMockMovie = (id, title, rating) => ({
    id: id,
    title: title,
    original_title: title,
    rating: {
        average: rating,
        max: 10,
        min: 0
    },
    genres: ['剧情', '爱情'],
    year: '2023',
    images: {
        small: `https://picsum.photos/100/140?random=${id}`,
        large: `https://picsum.photos/200/280?random=${id}`,
        medium: `https://picsum.photos/150/210?random=${id}`
    },
    directors: [{ id: 1, name: '导演A' }],
    casts: [{ id: 1, name: '演员A' }, { id: 2, name: '演员B' }],
    subtype: 'movie'
});

const initialHotMovies = [
    getMockMovie(10001, '流浪地球2', 8.3),
    getMockMovie(10002, '满江红', 7.8),
    getMockMovie(10003, '蜘蛛侠：纵横宇宙', 8.9),
    getMockMovie(10004, '消失的她', 7.5),
    getMockMovie(10005, '长安三万里', 8.8),
    getMockMovie(10006, '奥本海默', 8.9),
    getMockMovie(10007, '孤注一掷', 7.2)
];

const initialTop250Movies = [
    getMockMovie(20001, '肖申克的救赎', 9.7),
    getMockMovie(20002, '霸王别姬', 9.6),
    getMockMovie(20003, '阿甘正传', 9.5),
    getMockMovie(20004, '泰坦尼克号', 9.4),
    getMockMovie(20005, '千与千寻', 9.4),
    getMockMovie(20006, '美丽人生', 9.3),
    getMockMovie(20007, '星际穿越', 9.3)
];

const initialNewMovies = [
    getMockMovie(30001, '热辣滚烫', 7.0),
    getMockMovie(30002, '飞驰人生2', 7.6),
    getMockMovie(30003, '第二十条', 7.3),
    getMockMovie(30004, '我们一起摇太阳', 7.8),
    getMockMovie(30005, '红毯先生', 6.9),
    getMockMovie(30006, '大红包', 6.5),
    getMockMovie(30007, '熊出没·逆转时空', 7.1)
];

export default {
    state: {   
        hot: {
            title: '影院热映',
            items: initialHotMovies
        },
        top250: {
            title: 'Top250',
            items: initialTop250Movies
        },
        news: {
            title: '即将上映',
            items: initialNewMovies
        },
        findByTag: {   // 根据标签查找的电影组
            title: '',
            items: []
        },  
        findByName: [],  //  根据名字查找的电影
        movInfo: [], // 单个电影信息
        movPhoto: [],
        actor: [],
    },
    mutations: {
        [MOV_FIND_BY_TAG](state, info) {
            state.findByTag.title = info.tag+'电影';
            state.findByTag.items = info.data || [];
        },
        [MOV_FIND_BY_NAME](state, info) {
            state.findByName = info || [];
        },
        [MOV_HOT](state, info) {
             state.hot.title = '影院热映';
             state.hot.items = info || initialHotMovies;
        },
        [MOV_TOP250](state, info) {
            state.top250.title = 'Top250';
            state.top250.items = info || initialTop250Movies;
        },
        [MOV_NEW](state, info) {
            state.news.title = '即将上映';
            state.news.items = info || initialNewMovies;
        },
        [MOV_INFO](state, info) {
            state.movInfo = info || [];
        },
        [MOV_INFO_PHOTO](state, info) {
            state.movPhoto = info || [];
        },
        [MOV_ACTOR](state, info) {
            state.actor = info || [];
        }
    },
    actions: {
        movHot({commit}) {  // hot
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/movie/in_theaters',
                    content: '',
                    methods: 'GET',
                })).then((res)=> {
                    commit(MOV_HOT, res.data.subjects);
                    resolve();
                }).catch((error)=> {
                    console.log('API请求失败，使用静态数据:', error);
                    commit(MOV_HOT, initialHotMovies);
                    resolve();
                });
            });
        },
        movTop250({commit}) { // top250
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/movie/top250',
                    content: '',
                    methods: 'GET',
                })).then((res)=> {
                    commit(MOV_TOP250, res.data.subjects);
                    resolve();
                }).catch((error)=> {
                    console.log('API请求失败，使用静态数据:', error);
                    commit(MOV_TOP250, initialTop250Movies);
                    resolve();
                });
            });
        },
        movNew({commit}) {  // 即将上映
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/movie/coming_soon',
                    content: '',
                    methods: 'GET',
                })).then((res)=> {
                    commit(MOV_NEW, res.data.subjects);
                    resolve();
                }).catch((error)=> {
                    console.log('API请求失败，使用静态数据:', error);
                    commit(MOV_NEW, initialNewMovies);
                    resolve();
                });
            });
        },
        movInfo({commit}, movId) {  // 根据传入的电影id返回电影详细信息
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/movie/subject/'+movId,
                    content: '',
                    methods: 'GET',
                })).then((res)=> {
                    console.log(res.data);
                    commit(MOV_INFO, res.data);
                    resolve();
                }).catch((error)=> {
                    console.log('API请求失败:', error);
                    commit(MOV_INFO, getMockMovie(movId, '电影详情', 8.0));
                    resolve();
                });
            });
        },
        movPhoto({commit}, movId) {  // 获取剧照，需要许可，so...
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/movie/subject/'+movId+'/photos',
                    content: '',
                    methods: 'GET',
                })).then((res)=> {
                    commit(MOV_INFO_PHOTO, res.data.photos);
                    resolve();
                }).catch((error)=> {
                    console.log('API请求失败:', error);
                    commit(MOV_INFO_PHOTO, []);
                    resolve();
                });
            });
        },
        movFindByTag({commit}, tag) {  // 根据传入的tag搜电影组
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/movie/search?',
                    content: qs.stringify({tag: tag}),  // query
                    methods: 'GET',
                })).then((res)=> {
                    commit(MOV_FIND_BY_TAG, { 
                        data: res.data.subjects, 
                        tag: tag
                    });
                    resolve();
                }).catch((error)=> {
                    console.log('API请求失败，使用静态数据:', error);
                    const mockData = Array.from({length: 10}, (_, i) => 
                        getMockMovie(40000 + i, `${tag}电影${i+1}`, 7.0 + Math.random())
                    );
                    commit(MOV_FIND_BY_TAG, { data: mockData, tag: tag });
                    resolve();
                });
            });
        },
        movFindByName({commit}, movInfo) { // 传入的movInfo为查询信息
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/movie/search?',
                    content: qs.stringify({q: movInfo}),
                    methods: 'GET',
                })).then((res)=> {
                    commit(MOV_FIND_BY_NAME, res.data.subjects);
                    resolve();
                }).catch((error)=> {
                    console.log('API请求失败，使用静态数据:', error);
                    const mockData = Array.from({length: 5}, (_, i) => 
                        getMockMovie(50000 + i, `${movInfo}相关电影${i+1}`, 7.0 + Math.random())
                    );
                    commit(MOV_FIND_BY_NAME, mockData);
                    resolve();
                });
            });
        },
        movActor({commit}, id) {
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/movie/celebrity/'+id,
                    content: '',
                    methods: 'GET'
                })).then(res=> {
                    commit(MOV_ACTOR, res.data);
                    resolve();
                }).catch(error=> {
                    console.log('API请求失败:', error);
                    commit(MOV_ACTOR, []);
                    resolve();
                });
            });
        }
    }
}
