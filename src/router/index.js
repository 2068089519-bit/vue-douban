import Vue from 'vue';
import Router from 'vue-router';
import App from '@/App';

import main from '@/components/Main';
import index from '@/components/Index';

import movie from '@/components/movie/Movie';
import movieSubject from '@/components/movie/MovieSubject';
import actorInfo from '@/components/movie/MovieActorInfo'
import hotMovies from '@/components/movie/HotMovies'

import baseMore from '@/components/base/BaseMore';
import hotMore from '@/components/base/HotMore';

import book from '@/components/book/Book';
import bookMore from '@/components/book/BookMore';
import bookSubject from '@/components/book/BookSubject'

import music from '@/components/music/music';
import musicSubject from '@/components/music/MusicSubject'

import searchResult from '@/components/searchResult'

import login from '@/components/user/Login'
import my from '@/components/user/My'
import about from '@/components/user/About'

Vue.use(Router);

const router = new Router({
  routes: [
    {
      path: '/login',
      name: 'login',
      component: login
    },
    {
      path: '/',
      component: main,
      children: [
        {path: '', name: 'main', component: index},
        {path: 'hotMore', name: 'hotMore', component: hotMore},
        {path: 'my', name: 'my', component: my, meta: { requiresAuth: true }},
        {path: 'about', name: 'about', component: about},

        {path: 'search', name: 'result', component: searchResult},

        // movie
        {path: 'movie', name: 'movie', component: movie},
        {path: 'movie/hot', name: 'hotMovies', component: hotMovies},
        {path: 'movie/more', name: 'movieMore', component: baseMore},
        {path: 'movie/subject', name: 'subject', component: movieSubject},
        {path: 'movie/celebrity', name: 'actorInfo', component: actorInfo},

        // book
        {path: 'book', name: 'book', component: book},
        {path: 'book/more', name: 'bookMore', component: bookMore},
        {path: 'book/classfiy', name: 'bookClassfiy', component: baseMore},
        {path: 'book/subject', name: 'bookSubject', component: bookSubject},
      
        // music
        {path: 'music', name: 'music', component: music},
        {path: 'music/more', name: 'musicMore', component: bookMore},
        {path: 'music/classfiy', name: 'musicClassfiy', component: baseMore},
        {path: 'music/subject', name: 'musicSubject', component: musicSubject},
        
      ]
    }
  ]
})

router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  
  if (to.name === 'login') {
    if (isLoggedIn) {
      next({ name: 'main' })
    } else {
      next()
    }
  } else {
    if (!isLoggedIn) {
      next({ name: 'login' })
    } else {
      next()
    }
  }
})

export default router
