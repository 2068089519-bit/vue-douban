<template>
    <div id="hot-movies">
        <div class="page-header">
            <h1>影院热映</h1>
            <p class="subtitle">近期正在上映的热门电影</p>
        </div>
        
        <div class="movies-grid">
            <div class="movie-card" v-for="movie in movies" :key="movie.id" @click="goToDetail(movie)">
                <div class="movie-poster">
                    <img :src="movie.poster" :alt="movie.title" class="poster-img"/>
                    <div class="rating-badge">
                        <span class="rating">{{ movie.rating }}</span>
                    </div>
                </div>
                <div class="movie-info">
                    <h3 class="movie-title">{{ movie.title }}</h3>
                    <p class="movie-year">{{ movie.year }} / {{ movie.country }}</p>
                    <p class="movie-genre">{{ movie.genre }}</p>
                    <p class="movie-desc">{{ movie.description }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            movies: [
                {
                    id: 1,
                    title: '流浪地球2',
                    year: '2023',
                    country: '中国大陆',
                    genre: '科幻 / 冒险',
                    rating: '8.3',
                    description: '太阳即将毁灭，人类在地球表面建造出巨大的推进器，寻找新的家园。',
                    poster: 'https://picsum.photos/200/280?random=11'
                },
                {
                    id: 2,
                    title: '满江红',
                    year: '2023',
                    country: '中国大陆',
                    genre: '悬疑 / 喜剧',
                    rating: '7.8',
                    description: '南宋绍兴年间，岳飞死后四年，秦桧率兵与金国会谈。',
                    poster: 'https://picsum.photos/200/280?random=12'
                },
                {
                    id: 3,
                    title: '蜘蛛侠：纵横宇宙',
                    year: '2023',
                    country: '美国',
                    genre: '动画 / 动作',
                    rating: '8.9',
                    description: '迈尔斯与关诗琪重聚，二人穿梭多元宇宙，遇见了蜘蛛侠联盟。',
                    poster: 'https://picsum.photos/200/280?random=13'
                },
                {
                    id: 4,
                    title: '消失的她',
                    year: '2023',
                    country: '中国大陆',
                    genre: '悬疑 / 犯罪',
                    rating: '7.5',
                    description: '何非的妻子李木子在结婚周年旅行中离奇消失。',
                    poster: 'https://picsum.photos/200/280?random=14'
                },
                {
                    id: 5,
                    title: '长安三万里',
                    year: '2023',
                    country: '中国大陆',
                    genre: '动画 / 历史',
                    rating: '8.8',
                    description: '安史之乱后，高适回忆与李白的一生友谊。',
                    poster: 'https://picsum.photos/200/280?random=15'
                },
                {
                    id: 6,
                    title: '奥本海默',
                    year: '2023',
                    country: '美国',
                    genre: '传记 / 历史',
                    rating: '8.9',
                    description: '讲述"原子弹之父"罗伯特·奥本海默的故事。',
                    poster: 'https://picsum.photos/200/280?random=16'
                }
            ]
        }
    },
    methods: {
        goToDetail(movie) {
            this.$router.push({
                name: 'subject',
                query: { id: movie.id }
            })
        }
    }
}
</script>

<style lang="less" scoped>
#hot-movies {
    min-height: 100vh;
    background: linear-gradient(180deg, #e8f5e9 0%, #fff 100%);
    padding: 20px 18px;
    
    .page-header {
        text-align: center;
        margin-bottom: 30px;
        padding: 20px 0;
        
        h1 {
            font-size: 24px;
            color: #42BD56;
            margin: 0 0 8px 0;
            font-weight: 600;
        }
        
        .subtitle {
            font-size: 14px;
            color: #666;
            margin: 0;
        }
    }
    
    .movies-grid {
        display: flex;
        flex-direction: column;
        gap: 16px;
        
        .movie-card {
            background: #fff;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
            display: flex;
            cursor: pointer;
            transition: all 0.3s ease;
            
            &:hover {
                transform: translateY(-4px);
                box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
            }
            
            .movie-poster {
                position: relative;
                width: 120px;
                flex-shrink: 0;
                
                .poster-img {
                    width: 100%;
                    height: 180px;
                    object-fit: cover;
                    background: #f0f0f0;
                }
                
                .rating-badge {
                    position: absolute;
                    top: 8px;
                    right: 8px;
                    background: linear-gradient(135deg, #42BD56 0%, #3BA94D 100%);
                    padding: 4px 8px;
                    border-radius: 6px;
                    box-shadow: 0 2px 8px rgba(66, 189, 86, 0.4);
                    
                    .rating {
                        color: #fff;
                        font-size: 13px;
                        font-weight: bold;
                    }
                }
            }
            
            .movie-info {
                flex: 1;
                padding: 16px;
                display: flex;
                flex-direction: column;
                justify-content: flex-start;
                
                .movie-title {
                    font-size: 17px;
                    color: #333;
                    margin: 0 0 6px 0;
                    font-weight: 500;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                
                .movie-year,
                .movie-genre {
                    font-size: 13px;
                    color: #666;
                    margin: 0 0 4px 0;
                }
                
                .movie-desc {
                    font-size: 13px;
                    color: #999;
                    margin: 8px 0 0 0;
                    line-height: 1.5;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
            }
        }
    }
}
</style>
