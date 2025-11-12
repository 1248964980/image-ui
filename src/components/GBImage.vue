<template>
    <div class="my-image" :style="containerStyle">
      <!-- 实际图片（懒加载/普通加载） -->
      <img
        :src="src"
        :alt="alt"
        :style="imageStyle"
        @load="handleLoad"
        @error="handleError"
        v-lazy="lazy ? src : undefined" 
      />
    </div>
  </template>
  
  <script>
  export default {
    name: 'GbImage', // 组件名（必须，Vue 识别用）
    props: {
      src: { type: String, required: true }, // 图片地址
      alt: { type: String, default: 'image' }, // 替代文本
      lazy: { type: Boolean, default: false }, // 是否懒加载
      loadingText: { type: String, default: '加载中...' }, // 加载提示
      errorText: { type: String, default: '图片加载失败' }, // 错误提示
      errorSrc: { type: String }, // 错误占位图地址
      width: { type: [String, Number], default: 'auto' }, // 图片宽度
      height: { type: [String, Number], default: 'auto' }, // 图片高度
      fit: { type: String, default: 'cover' } // object-fit 样式
    },
    data() {
      return {
        isLoading: true,
        error: false
      }
    },
    computed: {
      containerStyle() {
        return {
          width: this.width,
          height: this.height,
          position: 'relative',
          overflow: 'hidden'
        }
      },
      imageStyle() {
        return {
          width: '100%',
          height: '100%',
          objectFit: this.fit
        }
      }
    },
    methods: {
      handleLoad() {
        this.isLoading = false
        this.error = false
      },
      handleError() {
        this.isLoading = false
        this.error = true
      }
    }
  }
  </script>
  
  <style scoped>
  .my-image {
    background: #f5f5f5;
  }
  .loading, .error {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #999;
    font-size: 14px;
  }
  .error img {
    width: 50px;
    height: 50px;
    object-fit: contain;
  }
  </style>