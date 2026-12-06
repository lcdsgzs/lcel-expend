const {
	serverStart
} = require('@licheng99/lcel-framework');  

// 启动 elpis 服务
const app = serverStart({
	name: 'LcelExpend',
  icon: '/static/logo.png',
	homePage: '/view/project-list'
});
