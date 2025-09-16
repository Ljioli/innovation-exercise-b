<template>
  <div>
    <el-container>
      <el-aside width="200px">
        <el-row class="tac">
          <el-col :span="24">
            <h2 class="mb-2">后台管理系统</h2>
            <el-menu :default-active="editableTabsValue" class="el-menu-vertical-demo" active-text-color="#ffF"
              background-color="#3672aa">
              <el-menu-item index="index" @click="handleMenuClick('index')">
                <el-icon><icon-menu /></el-icon>
                <span>首页</span>
              </el-menu-item>
              <el-menu-item index="user" @click="handleMenuClick('user')">
                <el-icon>
                  <Avatar />
                </el-icon>
                <span>用户管理</span>
              </el-menu-item>
              <el-menu-item index="content" @click="handleMenuClick('content')">
                <el-icon>
                  <Management />
                </el-icon>
                <span>文章管理</span>
              </el-menu-item>
              <el-sub-menu index="resource" @click="handleMenuClick('resource')">
                <template #title>
                  <el-icon>
                    <Tools />
                  </el-icon>
                  <span>资源管理</span>
                </template>
                <el-menu-item index="resourceVenue" @click="handleMenuClick('resourceVenue')">
                  <el-icon>
                    <LocationInformation />
                  </el-icon>
                  <span>场馆开放</span>
                </el-menu-item>

                <el-menu-item index="resourceEquipment" @click="handleMenuClick('resourceEquipment')">
                  <el-icon>
                    <Bicycle />
                  </el-icon>
                  <span>器材管理</span>
                </el-menu-item>
              </el-sub-menu>
            </el-menu>
          </el-col>
        </el-row>
      </el-aside>
      <el-container>
        <el-header>
          <el-menu :default-active="editableTabsValue" class="el-menu-demo" mode="horizontal" :ellipsis="false"
            style="box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1); background-color: #fff">
            <el-breadcrumb separator="/" class="header-left">
              <el-breadcrumb-item v-for="item in currentBreadcrumb" :key="item">{{
                item
              }}</el-breadcrumb-item>
            </el-breadcrumb>

            <el-dropdown class="header-right">
              <span class="el-dropdown-link">
                <el-avatar :size="32" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
                  style="margin-right: 8px" />
                <el-icon class="el-icon--right">
                  <arrow-down />
                </el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item index="profile" @click="handleMenuClick('profile')">个人中心</el-dropdown-item>
                  <el-dropdown-item divided>退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </el-menu>

          <div class="custom-tabs">
            <el-tag v-for="item in editableTabs" :key="item.name" :closable="editableTabs.length > 1"
              :type="editableTabsValue === item.name ? 'primary' : 'info'" @close="removeTab(item.name)"
              @click="handleTagClick(item.name)" class="custom-tab-tag">
              {{ item.title }}
            </el-tag>
          </div>
          <el-main style="background: #f7f8fa;">
            <el-card style="height: calc(100vh - 150px)">
              <router-view />
            </el-card>
          </el-main>
        </el-header>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Menu as IconMenu, Tools, ArrowDown, LocationInformation, Bicycle, Avatar, Management } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

// tab配置映射
interface TabItem {
  title: string
  name: string
  path: string
  breadcrumb: string[]
}

const tabMap: Record<string, TabItem> = {
  index: {
    title: '首页',
    name: 'index',
    path: '/',
    breadcrumb: ['首页'],
  },
  profile: {
    title: '个人中心',
    name: 'profile',
    path: '/profile',
    breadcrumb: ['首页', '个人中心'],
  },
  user: {
    title: '用户管理',
    name: 'user',
    path: '/user',
    breadcrumb: ['首页', '用户管理'],
  },
  content: {
    title: '文章管理',
    name: 'content',
    path: '/content',
    breadcrumb: ['首页', '文章管理'],
  },
  resourceVenue: {
    title: '场馆开放',
    name: 'resourceVenue',
    path: '/resourceVenue',
    breadcrumb: ['首页', '资源管理', '场馆开放'],
  },
  resourceEquipment: {
    title: '器材管理',
    name: 'resourceEquipment',
    path: '/resourceEquipment',
    breadcrumb: ['首页', '资源管理', '器材管理'],
  },

}

type TabKey = keyof typeof tabMap

// 当前打开的标签页数组，初始只包含首页
const editableTabs = ref<TabItem[]>([{ ...tabMap.index }])
// 当前激活的标签页
const editableTabsValue = ref('index')

// 点击菜单项
function handleMenuClick(key: TabKey) {
  const tab = tabMap[key]
  if (!editableTabs.value.find((t) => t.name === tab.name)) {
    editableTabs.value.push(tab)
  }
  editableTabsValue.value = tab.name
  router.push(tab.path)
}

// 点击标签页
function handleTagClick(name: string) {
  const t = editableTabs.value.find((t) => t.name === name)
  if (t) {
    editableTabsValue.value = t.name
    router.push(t.path)
  }
}

// 删除标签页
function removeTab(targetName: string) {
  const tabs = editableTabs.value
  let activeName = editableTabsValue.value
  if (activeName === targetName) {
    tabs.forEach((tab, index) => {
      if (tab.name === targetName) {
        const nextTab = tabs[index + 1] || tabs[index - 1]
        if (nextTab) {
          activeName = nextTab.name
        }
      }
    })
  }
  editableTabsValue.value = activeName
  editableTabs.value = tabs.filter((tab) => tab.name !== targetName)
  // 同步路由
  const activeTab = editableTabs.value.find((tab) => tab.name === activeName)
  if (activeTab) {
    router.push(activeTab.path)
  }
}

// 监听路由变化，自动切换tab
watch(
  () => route.path,
  (newPath) => {
    const tab = Object.values(tabMap).find((t) => t.path === newPath)
    if (tab) {
      if (!editableTabs.value.find((t) => t.name === tab.name)) {
        editableTabs.value.push(tab)
      }
      editableTabsValue.value = tab.name
    }
  },
  { immediate: true },
)

const currentBreadcrumb = computed(() => {
  const tab = editableTabs.value.find((t) => t.name === editableTabsValue.value)
  return tab?.breadcrumb || []
})
</script>

<style scoped>
.tac {
  height: 100vh;
  background-color: #3672aa;
}

.tac h2 {
  margin: 40px 0;
  text-align: center;
  color: #fff;
}

.el-menu-vertical-demo {
  border: none !important;
}

.el-menu-vertical-demo .el-menu-item,
.el-menu-vertical-demo .el-icon,
.el-menu-vertical-demo .el-sub-menu__title span {
  color: #fff !important;
  font-weight: bold;
}

.el-menu-vertical-demo .el-menu-item.is-active,
.el-menu-vertical-demo .el-sub-menu.is-active>.el-sub-menu__title {
  background: #55bde6 !important;
}

.el-header {
  padding: 0;
}

.header-right {
  margin-left: auto;
  margin-right: 20px;
}

/* 下拉菜单 */
.el-dropdown-link,
.header-left {
  display: flex;
  align-items: center;
  font-weight: bold;
  margin-left: 20px;
}

/* 去除点击时的高亮效果 */
.el-dropdown-link:focus,
.el-dropdown-link:active {
  outline: none;
  box-shadow: none;
  cursor: pointer;
}

.custom-tabs {
  padding: 12px 0 8px 16px;
  min-height: 40px;
}

.custom-tab-tag {
  margin-right: 8px;
  cursor: pointer;
  user-select: none;
}
</style>