// import { useGLTF,Text3D,planeGeometry} from "@react-three/drei";
// import { useFrame, useLoader } from "@react-three/fiber";
// import { useRef } from "react"
// import { Leva, useControls } from "leva";
// import { AmbientLight, DoubleSide, PlaneGeometry, ShaderMaterial, TextureLoader } from "three";

import { shaderMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { DoubleSide } from "three";
import { plane } from "three/examples/jsm/Addons.js";

// export default function Exprience () {

//     //leva - the debug ui 
//     const {positon} = useControls("Position",{
//      x:{value:0,min:-5,max:4,step:0.01},
//        y:{value:0,min:5,max:4,step:0.01},
//          z:{value:0,min:5,max:4,step:0.01}
//     })
// //    const cubeRef = useRef(null);
// //    useFrame((state,delta) =>{
// //      cubeRef.current.rotation.x += delta;
// //    });

// //tecture
// // const texture = useLoader(TextureLoader,"./texture.jpg");

// //model 
// const {scene} = useGLTF("./bumblebee.glb");
// {console.log(scene)}
// return (
//         <>
//        <ambientLight intensity={0.5} />
//        {/* <directionalLight intensity={2} position={[2,0,0]} /> */}
//            <mesh  >
//                  <planeGeometry args={[1,1]}/>
//                  <ShaderMaterial  />
//              </mesh> 
//              {/* <EnvironmentMap preset="sunshet"/> */}
//              {/* <primitive  object={scene}  /> */}
//             {/* <Text side={DoubleSide} color="black" anchorX="center" anchorY="middle">
//   hello world!
// </Text> */}
// {/* <Center top left>
//   <Text3D>hello</Text3D>
// </Center> */}

//         </>
//     )
// }

export default function Exprience() {
    const planeRef = useRef(null);
     useFrame((state,delta)=> {
        if(planeRef){
            planeRef.current.uniforms.uTime.value += delta;
        }
    })
    return (
        <>
        <ambientLight intensity={1} />
        <mesh >
            <planeGeometry   args={[3,3,32,32]} />
            <shaderMaterial  ref={planeRef} 
             vertexShader = {`
                uniform float uTime;
                 void main () {
                    vec3 newPosition = position;
                    newPosition.z = sin(newPosition.x * 2.0 + uTime);
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);                    }
                `}
              
                fragmentShader = {`
                    void main() {
                      gl_FragColor = vec4(1.0,0.1,1.0,1.0);
                    }
                    `}

                    uniforms={
                        {
                            uTime:{value:0}
                        }
                     
                    }
            />
            
        </mesh>
        </>
    )
}