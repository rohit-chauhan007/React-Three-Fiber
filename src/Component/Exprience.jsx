import { Environment, EnvironmentMap, useGLTF } from "@react-three/drei";
import { useFrame, useLoader } from "@react-three/fiber";
import { useRef } from "react"
import { AmbientLight, TextureLoader } from "three";

export default function Exprience () {
//    const cubeRef = useRef(null);
//    useFrame((state,delta) =>{
//      cubeRef.current.rotation.x += delta;
//    });

//tecture
// const texture = useLoader(TextureLoader,"./texture.jpg");

//model 
const {scene} = useGLTF("./bumblebee.glb");
{console.log(scene)}
return (
        <>
       <ambientLight intensity={0.5} />
       {/* <directionalLight intensity={2} position={[2,0,0]} /> */}
          {/* <mesh  >
                 <boxGeometry/>
                 <meshStandardMaterial map={texture} />
             </mesh> */}
             <EnvironmentMap preset="sunshet"/>
             <primitive scale={5} position-y ={-2} object={scene}  />
        </>
    )
}