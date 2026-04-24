import vue from 'vue';
import qs from 'qs';
import ajax from 'axios';

const MUSIC_EMOTION = 'MUSIC_EMOTION';
const MUSIC_IMPROVEMENT = 'MUSIC_IMPROVEMENT';
const MUSIC_TAG = 'MUSIC_TAG'; // 根据标签搜索图书数组
const MUSIC_QUERY = 'MUSIC_QUERY';
const MUSIC_ID = 'MUSIC_ID'; // 根据id搜图书具体信息

const musicCoverMap = {
    '叶惠美': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1076143.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1076143.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1076143.jpg'
    },
    '范特西': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1076142.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1076142.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1076142.jpg'
    },
    '七里香': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1076144.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1076144.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1076144.jpg'
    },
    '十一月的萧邦': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1326283.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1326283.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1326283.jpg'
    },
    '依然范特西': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1676705.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1676705.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1676705.jpg'
    },
    '我很忙': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s2924560.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s2924560.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s2924560.jpg'
    },
    '魔杰座': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s3359869.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s3359869.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s3359869.jpg'
    },
    '富士山下': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1360777.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1360777.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1360777.jpg'
    },
    '浮夸': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1105146.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1105146.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1105146.jpg'
    },
    '十年': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1105142.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1105142.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1105142.jpg'
    },
    'K歌之王': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1105143.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1105143.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1105143.jpg'
    },
    '爱情转移': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1360778.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1360778.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1360778.jpg'
    },
    '红玫瑰': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1105145.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1105145.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1105145.jpg'
    },
    '白玫瑰': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1105144.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1105144.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1105144.jpg'
    }
};

const getMockMusic = (id, title, author, rating) => {
    const cover = musicCoverMap[title] || {
        small: `https://picsum.photos/100/100?random=${id}`,
        medium: `https://picsum.photos/150/150?random=${id}`,
        large: `https://picsum.photos/200/200?random=${id}`
    };
    
    return {
        id: id,
        title: title,
        alt: '',
        author: [author],
        rating: {
            average: rating,
            max: 10,
            min: 0
        },
        image: cover.medium,
        images: {
            small: cover.small,
            large: cover.large,
            medium: cover.medium
        },
        tags: [
            { title: '流行', count: 1000 },
            { title: '华语', count: 800 }
        ],
        summary: '这是一张精彩的音乐专辑，收录了多首动人的歌曲。'
    };
};

const initialEmotionMusics = {
    title: '经典新碟榜',
    tag: '经典',
    items: [
        getMockMusic(100001, '叶惠美', '周杰伦', 9.4),
        getMockMusic(100002, '范特西', '周杰伦', 9.5),
        getMockMusic(100003, '七里香', '周杰伦', 9.1),
        getMockMusic(100004, '十一月的萧邦', '周杰伦', 9.2),
        getMockMusic(100005, '依然范特西', '周杰伦', 8.8),
        getMockMusic(100006, '我很忙', '周杰伦', 8.5),
        getMockMusic(100007, '魔杰座', '周杰伦', 8.6)
    ]
};

const initialImprovementMusics = {
    title: '粤语新碟榜',
    tag: '粤语',
    items: [
        getMockMusic(200001, '富士山下', '陈奕迅', 9.3),
        getMockMusic(200002, '浮夸', '陈奕迅', 9.4),
        getMockMusic(200003, '十年', '陈奕迅', 9.2),
        getMockMusic(200004, 'K歌之王', '陈奕迅', 9.0),
        getMockMusic(200005, '爱情转移', '陈奕迅', 8.9),
        getMockMusic(200006, '红玫瑰', '陈奕迅', 8.8),
        getMockMusic(200007, '白玫瑰', '陈奕迅', 8.7)
    ]
};

export default {
    state: {
        emotionMusics: initialEmotionMusics,
        improvementMusics: initialImprovementMusics,
        musics: {items: []},
        musicInfo: {}
    },
    mutations: {
        [MUSIC_EMOTION](state, info) {
            state.emotionMusics.title = info.title;
            state.emotionMusics.items = info.items || initialEmotionMusics.items;
            state.emotionMusics.tag = info.tag;
        },
        [MUSIC_IMPROVEMENT](state, info) {
            state.improvementMusics.title = info.title;
            state.improvementMusics.items = info.items || initialImprovementMusics.items;
            state.improvementMusics.tag = info.tag;
        },
        [MUSIC_TAG](state, info) {
            state.musics.title = info.title;
            state.musics.items = info.items || [];
            state.musics.tag = info.tag;
        },
        [MUSIC_QUERY](state, info) {
            state.musics = info || [];
        },
        [MUSIC_ID](state, info) {
            state.musicInfo = info || {};
        }
    },
    actions: {
        musicTag({commit}, tag) {  // 根据标签查找music
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/music/search?',
                    content: qs.stringify({tag: tag}),
                    methods: 'GET',
                })).then(res=> {
                    var obj = {
                        title: tag + '新碟榜',
                        items: res.data.musics,
                        tag: tag
                    };
                    if(tag == '经典') {
                        commit(MUSIC_EMOTION, obj);  // 经典类MUSIC
                    } else if (tag == '粤语') {
                        commit(MUSIC_IMPROVEMENT, obj);  // 粤语类MUSIC
                    } else {
                        commit(MUSIC_TAG, obj); 
                    }
                    resolve();
                }).catch(error=> {
                    console.log('API请求失败，使用静态数据:', error);
                    const mockData = Array.from({length: 10}, (_, i) => 
                        getMockMusic(300000 + i, `${tag}专辑${i+1}`, `歌手${i+1}`, 7.0 + Math.random())
                    );
                    var fallbackObj = {
                        title: tag + '新碟榜',
                        items: mockData,
                        tag: tag
                    };
                    if(tag == '经典') {
                        commit(MUSIC_EMOTION, fallbackObj);
                    } else if (tag == '粤语') {
                        commit(MUSIC_IMPROVEMENT, fallbackObj);
                    } else {
                        commit(MUSIC_TAG, fallbackObj);
                    }
                    resolve();
                });
            });
        },
        musicQuery({commit}, query) {  // 根据标签查找music
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/music/search?',
                    content: qs.stringify({q: query}),
                    methods: 'GET',
                })).then(res=> {  
                    commit(MUSIC_QUERY, res.data.musics);
                    resolve();
                }).catch(error=> {
                    console.log('API请求失败，使用静态数据:', error);
                    const mockData = Array.from({length: 5}, (_, i) => 
                        getMockMusic(400000 + i, `${query}相关专辑${i+1}`, `歌手${i+1}`, 7.0 + Math.random())
                    );
                    commit(MUSIC_QUERY, mockData);
                    resolve();
                });
            });
        },
        musicId({commit}, id) {
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/music/'+id,
                    content: '',
                    methods: 'GET',
                })).then(res=> { 
                    commit(MUSIC_ID, res.data);
                    resolve();
                }).catch(error=> {
                    console.log('API请求失败，使用静态数据:', error);
                    commit(MUSIC_ID, getMockMusic(id, '专辑详情', '未知歌手', 8.0));
                    resolve();
                });
            });
        }
    }
}
