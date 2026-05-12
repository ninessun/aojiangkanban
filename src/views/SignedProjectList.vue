<template>
  <div class="page-container">
    <div class="action-bar">
      <!-- 假设有一个编辑/新增页面，路径暂定为 /signed-project/edit -->
      <button class="btn-primary" @click="$router.push('/signed-project/edit')">
        + 新增签约项目
      </button>
      <button class="btn-default" @click="fetchData" :disabled="loading">
        刷新
      </button>
    </div>

    <div v-if="loading" class="loading">加载中...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else>
      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>签约日期</th>
            <th>项目名称</th>
            <th>合作企业</th>
            <th>项目负责人</th>
            <th>创建时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.signed_date || '-' }}</td>
            <td>{{ item.project_name || '-' }}</td>
            <td>{{ item.company_name || '-' }}</td>
            <td>{{ item.username || '-' }}</td>
            <td>{{ formatDate(item.created_at) }}</td>
            <td>
              <button class="btn-link" @click="$router.push(`/signed-project/edit/${item.id}`)">编辑</button>
              <button class="btn-link danger" @click="deleteItem(item.id)">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-if="items.length === 0" class="empty-state">暂无签约项目</div>
    </div>
  </div>
</template>

<script>
import { supabase } from '@/supabaseClient'

export default {
  name: 'SignedProjectList',
  data() {
    return {
      items: [],
      loading: false,
      error: null
    }
  },
  created() {
    this.fetchData()
  },
  methods: {
    async fetchData() {
      this.loading = true
      this.error = null
      try {
        const { data, error } = await supabase
          .from('kanban_signed_project')
          .select('*')
          .order('id', { ascending: false })

        if (error) throw error
        this.items = data
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
    async deleteItem(id) {
      if (!confirm('确定要删除这个签约项目吗？')) return
      
      try {
        const { error } = await supabase
          .from('kanban_signed_project')
          .delete()
          .eq('id', id)

        if (error) throw error
        
        // 从本地数组移除
        this.items = this.items.filter(item => item.id !== id)
      } catch (err) {
        alert('删除失败: ' + err.message)
      }
    },
    formatDate(dateString) {
      if (!dateString) return '-'
      return new Date(dateString).toLocaleString('zh-CN')
    }
  }
}
</script>

<style scoped>
/* 复用 GroupVisitList 的样式 */
.page-container {
  background: #fff;
  padding: 24px;
  border-radius: 4px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

.action-bar {
  margin-bottom: 16px;
  display: flex;
  gap: 10px;
}

.btn-primary {
  background-color: #1890ff;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.btn-default {
  background-color: #fff;
  border: 1px solid #d9d9d9;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.btn-link {
  background: none;
  border: none;
  color: #1890ff;
  cursor: pointer;
  margin-right: 8px;
}

.btn-link.danger {
  color: #ff4d4f;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}

.data-table th, .data-table td {
  padding: 12px 8px;
  text-align: left;
  border-bottom: 1px solid #e8e8e8;
}

.data-table th {
  background-color: #fafafa;
  font-weight: 600;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
}

.loading, .error {
  text-align: center;
  padding: 20px;
}

.error {
  color: red;
}
</style>