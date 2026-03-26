import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * フォレンジック3Dシーン
 * 資金フローを表現する3Dビジュアライゼーション
 * デザイン: 3色制限（白/グレー、赤、琥珀）
 */

interface ForensicSceneProps {
  mode?: 'flow' | 'network' | 'timeline'
}

export function ForensicScene({ mode = 'flow' }: ForensicSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    // コンテナサイズ取得（フォールバック付き）
    const width = mountRef.current.clientWidth || 800
    const height = mountRef.current.clientHeight || 400

    // シーン設定
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0) // 透明背景
    mountRef.current.appendChild(renderer.domElement)

    camera.position.z = 10
    camera.position.y = 2

    // ライト（最小限）
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3)
    scene.add(ambientLight)
    const pointLight = new THREE.PointLight(0xffffff, 0.5)
    pointLight.position.set(5, 10, 5)
    scene.add(pointLight)

    const group = new THREE.Group()
    scene.add(group)

    // マテリアル（3色制限）
    const whiteMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.3,
    })
    const redMat = new THREE.LineBasicMaterial({
      color: 0xdc2626,
      transparent: true,
      opacity: 0.8,
    })
    const amberMat = new THREE.LineBasicMaterial({
      color: 0xd97706,
      transparent: true,
      opacity: 0.6,
    })

    // 個別回転用ノード格納
    const animatedNodes: THREE.LineSegments[] = []

    // シーン構築
    const createFlowScene = () => {
      // 攻撃起点（赤）- 二十面体
      const originGeo = new THREE.IcosahedronGeometry(0.8, 1)
      const originWire = new THREE.WireframeGeometry(originGeo)
      const origin = new THREE.LineSegments(originWire, redMat)
      origin.position.set(-5, 2, 0)
      origin.userData.rotationSpeed = 0.01
      group.add(origin)
      animatedNodes.push(origin)

      // 中間ノード（白/グレー）- 八面体
      const nodes = [
        { pos: [-2.5, 1.5, 0], size: 0.5, speed: 0.008 },
        { pos: [0, 0, 0], size: 0.7, speed: 0.005 },
        { pos: [2.5, -0.5, 0], size: 0.5, speed: 0.007 },
        { pos: [4, -1.5, 0], size: 0.6, speed: 0.006 },
      ]

      nodes.forEach((node) => {
        const geo = new THREE.OctahedronGeometry(node.size, 0)
        const wire = new THREE.WireframeGeometry(geo)
        const mesh = new THREE.LineSegments(wire, whiteMat)
        mesh.position.set(node.pos[0], node.pos[1], node.pos[2])
        mesh.userData.rotationSpeed = node.speed
        group.add(mesh)
        animatedNodes.push(mesh)
      })

      // 終点（琥珀）- 立方体
      const terminalGeo = new THREE.BoxGeometry(1.2, 1.2, 1.2)
      const terminalWire = new THREE.WireframeGeometry(terminalGeo)
      const terminal = new THREE.LineSegments(terminalWire, amberMat)
      terminal.position.set(5.5, -2.5, 0)
      terminal.userData.rotationSpeed = 0.012
      group.add(terminal)
      animatedNodes.push(terminal)

      // 接続ライン（曲線風に）
      const linePoints = [
        [-5, 2, 0],
        [-2.5, 1.5, 0],
        [0, 0, 0],
        [2.5, -0.5, 0],
        [4, -1.5, 0],
        [5.5, -2.5, 0],
      ]

      for (let i = 0; i < linePoints.length - 1; i++) {
        const points = [
          new THREE.Vector3(
            linePoints[i][0],
            linePoints[i][1],
            linePoints[i][2]
          ),
          new THREE.Vector3(
            linePoints[i + 1][0],
            linePoints[i + 1][1],
            linePoints[i + 1][2]
          ),
        ]
        const geo = new THREE.BufferGeometry().setFromPoints(points)
        const mat =
          i === 0
            ? redMat.clone()
            : i === linePoints.length - 2
              ? amberMat.clone()
              : whiteMat.clone()
        const line = new THREE.Line(geo, mat)
        group.add(line)
      }

      // 背景グリッド
      const gridHelper = new THREE.GridHelper(30, 30, 0x222222, 0x111111)
      gridHelper.position.y = -5
      gridHelper.material.transparent = true
      gridHelper.material.opacity = 0.4
      scene.add(gridHelper)

      // 装飾パーティクル（小さな点）
      const particleGeo = new THREE.BufferGeometry()
      const particleCount = 100
      const positions = new Float32Array(particleCount * 3)
      for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 20
        positions[i + 1] = (Math.random() - 0.5) * 10
        positions[i + 2] = (Math.random() - 0.5) * 10
      }
      particleGeo.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
      )
      const particleMat = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.05,
        transparent: true,
        opacity: 0.3,
      })
      const particles = new THREE.Points(particleGeo, particleMat)
      scene.add(particles)
    }

    createFlowScene()

    // リサイズハンドラ
    const handleResize = () => {
      if (!mountRef.current) return
      const w = mountRef.current.clientWidth || 800
      const h = mountRef.current.clientHeight || 400
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    // マウス影響
    let mouseX = 0,
      mouseY = 0
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) / 1000
      mouseY = (e.clientY - window.innerHeight / 2) / 1000
    }
    window.addEventListener('mousemove', handleMouseMove)

    // アニメーションループ
    let frameId: number
    let time = 0
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      time += 0.016 // ~60fps

      // グループ全体の回転
      group.rotation.y += 0.003

      // マウス追従（滑らかに）
      group.rotation.x += (mouseY * 0.5 - group.rotation.x) * 0.05
      group.rotation.y += (mouseX * 0.5 - group.rotation.y) * 0.02

      // 各ノードの個別回転
      animatedNodes.forEach((node) => {
        node.rotation.x += node.userData.rotationSpeed || 0.01
        node.rotation.z += (node.userData.rotationSpeed || 0.01) * 0.5
      })

      // カメラの微細な揺れ
      camera.position.x = Math.sin(time * 0.5) * 0.3
      camera.position.y = 2 + Math.cos(time * 0.3) * 0.2

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(frameId)
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
      group.clear()
    }
  }, [mode])

  return (
    <div
      ref={mountRef}
      className="w-full"
      style={{ minHeight: '400px', height: '50vh' }}
    />
  )
}
