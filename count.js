import { confetti } from 'https://cdn.jsdelivr.net/npm/tsparticles-confetti/+esm';

// 导出粒子效果函数
export function createConfetti() {
    // 检查confetti是否已加载
    if (typeof confetti === 'function') {
        // 使用confetti库创建粒子效果
        confetti({
            particleCount: 100,
            spread: 80,
            origin: {
                y: 0.5,
                x: 0.5
            },
            colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'],
            shapes: ['circle', 'square'],
            gravity: 0.7
        });
    }
}
