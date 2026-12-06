# 配置环境基础镜像
From node:18

# 创建工作目录
RUN mkdir -p /app/lcel-expend

# 进入工作目录
WORKDIR /app/lcel-expend

# 复制代码内容到工作目录
COPY . /app/lcel-expend

# 设置环境变量
ENV TimeZone=Asia/Shanghai

# 暴露端口
EXPOSE 8081

ENTRYPOINT npm run beta