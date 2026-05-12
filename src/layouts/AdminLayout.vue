<template>
  <div class="admin-layout">
    <!-- 侧边栏 -->
    <aside class="sidebar">
      <div class="logo">
        <h2>看板管理系统</h2>
      </div>
      <nav class="menu">
        <router-link to="/company-need" class="menu-item">
          企业需求
        </router-link>
        <router-link to="/visit-log" class="menu-item">
          专家走访
        </router-link>
        <router-link to="/signed-project" class="menu-item">
          签约项目
        </router-link>
      </nav>
    </aside>

    <!-- 主内容区 -->
    <main class="main-content">
      <header class="header">
        <!-- 根据当前路由动态显示标题，或者保持固定 -->
        <h1>{{ $route.name === 'GroupVisitList' || $route.name === 'GroupVisitEdit' ? '专家团队走访管理' : '企业需求管理' }}</h1>
      </header>
      <div class="content-wrapper">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'AdminLayout'
}
</script>

<!-- style 保持不变 -->
<style scoped>
/* ... 之前的样式 ... */
.admin-layout {
  display: flex;
  min-height: 100vh;
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

.sidebar {
  width: 240px;
  background-color: #001529;
  color: #fff;
  display: flex;
  flex-direction: column;
}

.logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #002140;
  margin: 0;
}

.logo h2 {
  font-size: 18px;
  margin: 0;
  color: #fff;
}

.menu {
  padding-top: 20px;
}

.menu-item {
  display: block;
  padding: 15px 20px;
  color: rgba(255, 255, 255, 0.65);
  text-decoration: none;
  transition: all 0.3s;
}

.menu-item:hover,
.menu-item.router-link-exact-active {
  color: #fff;
  background-color: #1890ff;
}

.icon {
  margin-right: 10px;
}

.main-content {
  flex: 1;
  background-color: #f0f2f5;
  display: flex;
  flex-direction: column;
}

.header {
  background: #fff;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  box-shadow: 0 1px 4px rgba(0, 21, 41, .08);
}

.header h1 {
  font-size: 20px;
  margin: 0;
  font-weight: 500;
}

.content-wrapper {
  padding: 24px;
  flex: 1;
  overflow-y: auto;
}
</style>