import vue from 'vue';
import qs from 'qs';
import ajax from 'axios';

const BOOK_EMOTION = 'BOOK_EMOTION';
const BOOK_IMPROVEMENT = 'BOOK_IMPROVEMENT';
const BOOK_TAG = 'BOOK_TAG'; // 根据标签搜索图书数组
const BOOK_QUERY = 'BOOK_QUERY'; // 根据关键字搜索图书数组
const BOOK_ID = 'BOOK_ID'; // 根据id搜图书具体信息

const bookCoverMap = {
    '活着': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1072305.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1072305.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1072305.jpg'
    },
    '百年孤独': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s29708471.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s29708471.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s29708471.jpg'
    },
    '追风筝的人': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1727290.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1727290.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1727290.jpg'
    },
    '挪威的森林': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1008915.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1008915.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1008915.jpg'
    },
    '围城': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1008913.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1008913.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1008913.jpg'
    },
    '平凡的世界': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1244009.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1244009.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1244009.jpg'
    },
    '解忧杂货店': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s25899996.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s25899996.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s25899996.jpg'
    },
    '小王子': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1237350.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1237350.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1237350.jpg'
    },
    '牧羊少年奇幻之旅': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1292269.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1292269.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1292269.jpg'
    },
    '人类简史': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s27645671.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s27645671.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s27645671.jpg'
    },
    '未来简史': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s29303611.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s29303611.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s29303611.jpg'
    },
    '思考，快与慢': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s1107553.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s1107553.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s1107553.jpg'
    },
    '穷查理宝典': {
        small: 'https://img9.doubanio.com/view/subject/s/public/s26795864.jpg',
        medium: 'https://img9.doubanio.com/view/subject/m/public/s26795864.jpg',
        large: 'https://img9.doubanio.com/view/subject/l/public/s26795864.jpg'
    }
};

const getMockBook = (id, title, author, rating, pubdate) => {
    const cover = bookCoverMap[title] || {
        small: `https://picsum.photos/100/140?random=${id}`,
        medium: `https://picsum.photos/150/210?random=${id}`,
        large: `https://picsum.photos/200/280?random=${id}`
    };
    
    return {
        id: id,
        title: title,
        subtitle: '',
        author: [author],
        publisher: '出版社',
        pubdate: pubdate,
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
            { title: '小说', count: 1000 },
            { title: '文学', count: 800 }
        ],
        summary: '这是一本精彩的图书，讲述了一个动人的故事。'
    };
};

const initialEmotionBooks = {
    title: '最受关注的图书 | 情感类',
    tag: '情感',
    items: [
        getMockBook(100001, '活着', '余华', 9.4, '2012-8-1'),
        getMockBook(100002, '百年孤独', '加西亚·马尔克斯', 9.3, '2011-6-1'),
        getMockBook(100003, '追风筝的人', '卡勒德·胡赛尼', 8.9, '2006-5-1'),
        getMockBook(100004, '挪威的森林', '村上春树', 8.7, '2001-2-1'),
        getMockBook(100005, '围城', '钱钟书', 9.0, '1991-2-1'),
        getMockBook(100006, '平凡的世界', '路遥', 9.0, '2012-3-1'),
        getMockBook(100007, '解忧杂货店', '东野圭吾', 8.5, '2014-5-1')
    ]
};

const initialImprovementBooks = {
    title: '最受关注的图书 | 励志类',
    tag: '励志',
    items: [
        getMockBook(200001, '小王子', '圣埃克苏佩里', 9.0, '2018-3-1'),
        getMockBook(200002, '牧羊少年奇幻之旅', '保罗·柯艾略', 8.5, '2009-3-1'),
        getMockBook(200003, '人类简史', '尤瓦尔·赫拉利', 9.1, '2017-2-1'),
        getMockBook(200004, '未来简史', '尤瓦尔·赫拉利', 8.7, '2017-2-1'),
        getMockBook(200005, '思考，快与慢', '丹尼尔·卡尼曼', 8.1, '2012-7-1'),
        getMockBook(200006, '穷查理宝典', '彼得·考夫曼', 8.9, '2010-9-1'),
        getMockBook(200007, '活着', '余华', 9.4, '2012-8-1')
    ]
};

export default {
    state: {
        emotionBooks: initialEmotionBooks,
        improvementBooks: initialImprovementBooks,
        books: {items: []},
        bookInfo: {}
    },
    mutations: {
        [BOOK_EMOTION](state, info) {
            state.emotionBooks.title = info.title;
            state.emotionBooks.items = info.items || initialEmotionBooks.items;
            state.emotionBooks.tag = info.tag;
        },
        [BOOK_IMPROVEMENT](state, info) {
            state.improvementBooks.title = info.title;
            state.improvementBooks.items = info.items || initialImprovementBooks.items;
            state.improvementBooks.tag = info.tag;
        },
        [BOOK_TAG](state, info) {
            state.books.title = info.title;
            state.books.items = info.items || [];
            state.books.tag = info.tag;
        },
        [BOOK_QUERY](state, info) { ;
            state.books = info || []; 
        },
        [BOOK_ID](state, info) {
            state.bookInfo = info || {};
        }
    },
    actions: {
        bookTag({commit}, tag) {  // 根据标签查找book
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/book/search?',
                    content: qs.stringify({tag: tag}),
                    methods: 'GET',
                })).then(res=> {
                    var obj = {
                        title: '最受关注的图书 | ' + tag + '类',
                        items: res.data.books,
                        tag: tag
                    };
                    if(tag == '情感') {
                        commit(BOOK_EMOTION, obj);  // 情感类book
                    } else if (tag == '励志') {
                        commit(BOOK_IMPROVEMENT, obj);  // 励志类book
                    } else {
                        commit(BOOK_TAG, obj); 
                    }
                    resolve();
                }).catch(error=> {
                    console.log('API请求失败，使用静态数据:', error);
                    const mockData = Array.from({length: 10}, (_, i) => 
                        getMockBook(300000 + i, `${tag}书籍${i+1}`, `作者${i+1}`, 7.0 + Math.random(), '2023-01-01')
                    );
                    var fallbackObj = {
                        title: '最受关注的图书 | ' + tag + '类',
                        items: mockData,
                        tag: tag
                    };
                    if(tag == '情感') {
                        commit(BOOK_EMOTION, fallbackObj);
                    } else if (tag == '励志') {
                        commit(BOOK_IMPROVEMENT, fallbackObj);
                    } else {
                        commit(BOOK_TAG, fallbackObj);
                    }
                    resolve();
                });
            });
        },
        bookQuery({commit}, query) {  // 根据关键字查找book
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/book/search?',
                    content: qs.stringify({q: query}),
                    methods: 'GET',
                })).then(res=> {  
                    commit(BOOK_QUERY, res.data.books);
                    resolve();
                }).catch(error=> {
                    console.log('API请求失败，使用静态数据:', error);
                    const mockData = Array.from({length: 5}, (_, i) => 
                        getMockBook(400000 + i, `${query}相关书籍${i+1}`, `作者${i+1}`, 7.0 + Math.random(), '2023-01-01')
                    );
                    commit(BOOK_QUERY, mockData);
                    resolve();
                });
            });
        },
        bookId({commit}, id) {
            return new Promise((resolve) => {
                ajax.post('http://127.0.0.1:3000', qs.stringify({
                    path: '/v2/book/'+id,
                    content: '',
                    methods: 'GET',
                })).then(res=> { 
                    console.log(res.data);
                    commit(BOOK_ID, res.data);
                    resolve();
                }).catch(error=> {
                    console.log('API请求失败，使用静态数据:', error);
                    commit(BOOK_ID, getMockBook(id, '书籍详情', '未知作者', 8.0, '2023-01-01'));
                    resolve();
                });
            });
        }
    }
}
