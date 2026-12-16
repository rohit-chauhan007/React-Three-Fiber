import { useFrame } from "@react-three/fiber";
import { useRef } from "react"

export default function Exprience () {
//    const cubeRef = useRef(null);
//    useFrame((state,delta) =>{
//      cubeRef.current.rotation.x += delta;
//    });

    return (
        <>
          <mesh  ref={cubeRef}>
                 <boxGeometry/>
                 <meshBasicMaterial color={"red"} />
             </mesh>
        </>
    )
}