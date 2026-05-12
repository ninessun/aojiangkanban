import Vue from 'vue'
import VueRouter from 'vue-router'
import AdminLayout from '../layouts/AdminLayout.vue'
import CompanyNeedList from '../views/CompanyNeedList.vue'
import CompanyNeedEdit from '../views/CompanyNeedEdit.vue'
// 导入新组件
import GroupVisitList from '../views/GroupVisitList.vue'
import GroupVisitEdit from '../views/GroupVisitEdit.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    component: AdminLayout,
    children: [
      {
        path: '',
        redirect: '/company-need'
      },
      {
        path: 'company-need',
        name: 'CompanyNeedList',
        component: CompanyNeedList
      },
      {
        path: 'company-need/edit/:id?',
        name: 'CompanyNeedEdit',
        component: CompanyNeedEdit
      },
      // 新增走访记录路由
      {
        path: 'visit-log',
        name: 'GroupVisitList',
        component: GroupVisitList
      },
      {
        path: 'visit-log/edit/:id?',
        name: 'GroupVisitEdit',
        component: GroupVisitEdit
      },
      // 新增签约项目路由
      {
        path: '/signed-project',
        name: 'SignedProjectList',
        component: () => import('@/views/SignedProjectList.vue')
      },
      {
        path: '/signed-project/edit/:id?',
        name: 'SignedProjectEdit',
        component: () => import('@/views/SignedProjectEdit.vue')
      }
    ]
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router