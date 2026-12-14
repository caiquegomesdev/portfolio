import{C as e,D as t,F as n,G as r,K as i,L as a,M as o,O as s,R as c,T as l,U as u,V as d,X as f,Z as p,_ as m,a as h,at as g,b as _,ct as v,d as y,f as b,g as x,it as S,j as C,k as w,lt as T,m as E,n as D,o as O,ot as k,s as A,st as j,tt as M,x as N,z as P}from"./three.module-DsR5fhZN.js";import{n as F,t as I}from"./earthMask-I72pZJYx.js";import{l as L}from"./index-CvshfHZe.js";var R={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},z=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},B=new a(-1,1,1,-1,0,1),V=new class extends O{constructor(){super(),this.setAttribute(`position`,new m([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new m([0,2,0,0,2,0],2))}},H=class{constructor(e){this._mesh=new C(V,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,B)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ee=class extends z{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof p?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=S.clone(e.uniforms),this.material=new p({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new H(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},U=class extends z{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},te=class extends z{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},ne=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new k);this._width=n.width,this._height=n.height,t=new v(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:N}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ee(R),this.copyPass.material.blending=0,this.timer=new M}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}U!==void 0&&(r instanceof U?n=!0:r instanceof te&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new k);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},re=class extends z{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new y}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},W={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new y(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},G=class e extends z{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new k(256,256):new k(e.x,e.y),this.clearColor=new y(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new v(i,a,{type:N,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new v(i,a,{type:N,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new v(i,a,{type:N,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let s=W;this.highPassUniforms=S.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new p({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new k(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=S.clone(R.uniforms),this.blendMaterial=new p({uniforms:this.copyUniforms,vertexShader:R.vertexShader,fragmentShader:R.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new y,this._oldClearAlpha=1,this._basic=new o,this._fsQuad=new H(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new k(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new p({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new k(.5,.5)},direction:{value:new k(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new p({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};G.BlurDirectionX=new k(1,0),G.BlurDirectionY=new k(0,1);var K={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ie=class extends z{constructor(){super(),this.isOutputPass=!0,this.uniforms=S.clone(K.uniforms),this.material=new u({name:K.name,uniforms:this.uniforms,vertexShader:K.vertexShader,fragmentShader:K.fragmentShader}),this._fsQuad=new H(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},b.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},q=`
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
`,ae=`
uniform float uTime; uniform float uAmp; uniform vec3 uMouse; uniform float uMouseK; uniform float uPulse;
varying vec3 vN; varying vec3 vView; varying float vDisp; varying vec3 vSph;
${q}
float disp(vec3 p){
  float n=snoise(p*0.85+vec3(0.0,uTime*0.2,uTime*0.12));
  float n2=snoise(p*2.0-vec3(uTime*0.16))*0.35;
  float m=smoothstep(1.15,0.0,distance(normalize(p),uMouse))*uMouseK;
  return (n+n2)*uAmp+m*0.4+uPulse*0.3;
}
vec3 orth(vec3 v){return normalize(abs(v.x)>abs(v.z)?vec3(-v.y,v.x,0.0):vec3(0.0,-v.z,v.y));}
void main(){
  vec3 n=normalize(normal); float d=disp(position); vec3 dp=position+n*d;
  float e=0.012; vec3 t=orth(n); vec3 b=normalize(cross(n,t));
  vec3 p1=position+t*e; vec3 p2=position+b*e;
  vec3 d1=p1+normalize(p1)*disp(p1); vec3 d2=p2+normalize(p2)*disp(p2);
  vec3 nn=normalize(cross(d1-dp,d2-dp)); if(dot(nn,n)<0.0) nn=-nn;
  vec4 wp=modelMatrix*vec4(dp,1.0);
  vN=normalize(mat3(modelMatrix)*nn); vView=normalize(cameraPosition-wp.xyz); vDisp=d; vSph=normalize(position);
  gl_Position=projectionMatrix*viewMatrix*wp;
}`,oe=`
uniform float uTime; uniform vec3 uA; uniform vec3 uB; uniform vec3 uDeep; uniform float uFade; uniform float uLight;
const vec3 LK=vec3(1.0); mat3 H180(){return mat3(-0.574,0.426,0.426, 1.43,0.43,1.43, 0.144,0.144,-0.856);}
vec3 PRE(vec3 c){ vec3 sc=pow(clamp(c,0.0,1.0),vec3(1.0/2.2)); return pow(clamp(LK-H180()*sc,0.0,1.0),vec3(2.2)); }
uniform sampler2D uAtlas; uniform float uGlyphStart; uniform float uGlyphCount;
varying vec3 vN; varying vec3 vView; varying float vDisp; varying vec3 vSph;
float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){
  float facing=max(dot(normalize(vN),normalize(vView)),0.0);
  float fres=pow(1.0-facing,2.4);
  float band=smoothstep(-0.15,0.55,vDisp*2.6);
  vec3 base=mix(uDeep,uB*0.85,band);
  // superfície codificada: grade de glifos que muda com o tempo
  vec2 uv=vec2(atan(vSph.z,vSph.x)/6.28318+0.5, acos(clamp(vSph.y,-1.0,1.0))/3.14159);
  vec2 grid=vec2(64.0,30.0);
  vec2 cell=floor(uv*grid); vec2 lc=fract(uv*grid);
  float speed=0.6+hash21(vec2(cell.x,1.0))*1.6;
  float stream=fract(hash21(vec2(cell.x,7.0))-uTime*0.08*speed+cell.y/grid.y);
  float lit=smoothstep(0.75,1.0,stream);
  float gi=floor(hash21(cell+floor(uTime*speed*2.0))*uGlyphCount)+uGlyphStart;
  vec2 a=vec2(mod(gi,8.0),floor(gi/8.0));
  vec2 auv=vec2((a.x+lc.x)/8.0, 1.0-(a.y+(1.0-lc.y))/8.0);
  float glyph=texture2D(uAtlas,auv).a;
  vec3 code=uA*glyph*(0.12+lit*0.9)*(0.4+facing*0.8);
  float hot=smoothstep(0.35,0.75,vDisp*2.6)*0.7;
  vec3 col=base+uA*fres*0.95+uB*hot*0.7+code;
  col*=uFade; if(uLight>0.5) col=PRE(col);
  gl_FragColor=vec4(col,1.0);
}`,se=`varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,ce=`
uniform float uTime; uniform vec3 uColor; uniform vec3 uHot; uniform float uI; varying vec2 vUv;
${q}
void main(){
  vec2 p=vUv-0.5; float r=length(p)*2.0; float a=atan(p.y,p.x);
  float w=snoise(vec3(cos(a)*1.5,sin(a)*1.5,uTime*0.08))*0.7;
  float rays=pow(abs(sin(a*5.0+uTime*0.05+w)),30.0)+pow(abs(sin(a*9.0-uTime*0.04-w*0.5)),55.0)*0.5;
  float fall=pow(smoothstep(1.0,0.1,r),2.0)*smoothstep(0.2,0.38,r);
  vec3 c=mix(uColor,uHot,smoothstep(0.2,0.9,r))*rays*fall+uColor*exp(-r*4.0)*0.3;
  gl_FragColor=vec4(c*uI,1.0);
}`,le=`
attribute float aCell; attribute vec3 aColor; attribute float aSize; attribute float aSeed;
uniform float uTime; uniform float uPR; uniform float uFade;
varying vec3 vColor; varying float vCell; varying float vAlpha;
void main(){
  vec3 p=position;
  float ang=uTime*(0.02+0.06*fract(aSeed*7.13))*(aCell>=0.0?0.6:1.0);
  float c=cos(ang), s=sin(ang); p.xz=mat2(c,-s,s,c)*p.xz;
  p.y+=sin(uTime*0.7+aSeed*20.0)*0.12;
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=aSize*uPR*(28.0/-mv.z);
  vColor=aColor; vCell=aCell;
  vAlpha=uFade*(0.6+0.4*sin(uTime*1.7+aSeed*40.0));
}`,ue=`
uniform sampler2D uAtlas; uniform float uLight; varying vec3 vColor; varying float vCell; varying float vAlpha;
const vec3 LK=vec3(1.0); mat3 H180(){return mat3(-0.574,0.426,0.426, 1.43,0.43,1.43, 0.144,0.144,-0.856);}
vec3 PRE(vec3 c){ vec3 sc=pow(clamp(c,0.0,1.0),vec3(1.0/2.2)); return pow(clamp(LK-H180()*sc,0.0,1.0),vec3(2.2)); }
void main(){
  vec2 pc=gl_PointCoord; float a;
  if(vCell<0.0){ float d=length(pc-0.5); a=smoothstep(0.5,0.05,d); }
  else {
    vec2 cc=vec2(mod(vCell,8.0),floor(vCell/8.0));
    vec2 uv=vec2((cc.x+pc.x)/8.0, 1.0-(cc.y+pc.y)/8.0);
    a=texture2D(uAtlas,uv).a;
    float d=length(pc-0.5); if(uLight<0.5) a=max(a, smoothstep(0.5,0.0,d)*0.08);
  }
  if(a<0.02) discard;
  vec3 pc0=vColor*0.9; float la=1.0; if(uLight>0.5){ la=smoothstep(0.3,0.75,dot(vColor,vec3(0.3,0.5,0.2)))*(vCell<0.0?0.25:1.0); pc0=PRE(pc0*1.1); }
  gl_FragColor=vec4(pc0, a*vAlpha*(uLight>0.5?0.85*la:0.62));
}`,de=`
attribute vec3 aColor; attribute vec3 aLang; attribute float aSeed; attribute vec3 aSph;
uniform vec2 uOrigin; uniform float uSide; uniform float uK; uniform float uDir; uniform float uTime;
uniform vec2 uView; uniform float uPt; uniform vec2 uMouse; uniform float uPR;
uniform vec2 uPlanet; uniform float uPlanetR; uniform float uRot; uniform float uLight;
uniform vec2 uTarget; uniform float uTargetR; uniform sampler2D uEarth; uniform float uEarthRot;
uniform float uK2; uniform vec2 uCP[5]; uniform vec3 uCC[5]; uniform float uCR; uniform float uDim;
varying vec3 vColor; varying float vAlpha;
float rnd(float x){return fract(sin(x)*43758.5453);}
vec3 hue180(vec3 c){return mat3(-0.574,0.426,0.426, 1.43,0.43,1.43, 0.144,0.144,-0.856)*c;}
void main(){
  vec2 home=uOrigin+position.xy*uSide;
  vec3 vEarth=vec3(0.0); float vEarthK=0.0;
  float r1=rnd(aSeed*91.7), r2=rnd(aSeed*12.3), r3=rnd(aSeed*5.1);
  float delay=r1*0.45;
  float k=clamp((uK-delay)/(1.0-delay),0.0,1.0); k=k*k*(3.0-2.0*k);
  vec2 p; float shade=1.0; float a; float trn=sin(k*3.14159);
  if(uDir<0.0){
    // entrada: os pontos saem da esfera do planeta e montam o retrato
    float c=cos(uRot+aSeed*0.0), s=sin(uRot);
    vec3 q=vec3(aSph.x*c+aSph.z*s, aSph.y, -aSph.x*s+aSph.z*c);
    vec2 sp=uPlanet+vec2(q.x,-q.y)*uPlanetR;
    sp+=vec2(sin(uTime*0.8+aSeed*9.0),cos(uTime*0.6+aSeed*5.0))*k*3.0;
    vec2 mid=mix(home,sp,0.5)+vec2(0.0,-80.0*(r2-0.5))*sin(k*3.14159);
    p=mix(mix(home,mid,k),mix(mid,sp,k),k);
    shade=mix(1.0,0.35+0.65*(q.z*0.5+0.5),k);
    a=(1.0-smoothstep(0.86,1.0,uK));
  } else {
    // saída: o retrato vira código e mergulha no planeta ASCII
    // ponto uniforme no disco do globo (mesma projeção da Terra ASCII)
    float rr=sqrt(aSph.y*0.5+0.5)*0.985; float th=atan(aSph.z,aSph.x);
    vec2 dq=vec2(cos(th),sin(th))*rr;
    float pz=sqrt(max(0.0,1.0-rr*rr));
    float ct=0.9177, st=0.3971; // inclinação de 23,4°
    float y1=dq.y*ct-dq.x*st; float x1=dq.x*ct+dq.y*st;
    float lat=asin(clamp(y1,-1.0,1.0)); float lon=atan(x1,pz)-uEarthRot;
    vec2 uv=vec2(fract((lon+3.14159265)/6.2831853), 0.5-lat/3.14159265);
    float land=texture2D(uEarth,uv).r;
    float alat=abs(lat)*57.2958;
    vec3 sea=vec3(0.18,0.48,0.92);
    vec3 green=mix(vec3(0.14,0.54,0.30),vec3(0.36,0.73,0.39),r2);
    vec3 sand=vec3(0.85,0.66,0.36);
    vec3 earthC=land>0.5 ? (alat>64.0 ? vec3(0.92,0.95,1.0) : (alat>14.0&&alat<34.0&&r3>0.45 ? sand : green)) : sea;
    float light=max(0.0,dot(vec3(dq.x,dq.y,pz),normalize(vec3(-0.42,0.32,0.85))));
    earthC*=0.35+light*0.85;
    vec2 tgt=uTarget+vec2(dq.x,-dq.y)*uTargetR;
    vec2 mid=mix(home,tgt,0.45)+vec2((r2-0.5)*420.0,(r3-0.5)*120.0);
    p=mix(mix(home,mid,k),mix(mid,tgt,k),k);
    p+=vec2(sin(uTime*0.9+aSeed*11.0),cos(uTime*0.7+aSeed*7.0))*sin(k*3.14159)*10.0;
    a=1.0-smoothstep(0.93,1.0,uK);
    vEarth=earthC; vEarthK=smoothstep(0.5,0.95,k);
    if(uDir>1.5){
      // 3ª etapa: da Terra para as constelações de projetos
      float k2s=clamp(uK2/0.8,0.0,1.0);
      float km=clamp((k2s-r2*0.3)/0.7,0.0,1.0); km=km*km*(3.0-2.0*km);
      int ci=int(floor(r1*4.999));
      vec2 cp=uCP[0]; vec3 cc=uCC[0];
      if(ci==1){cp=uCP[1];cc=uCC[1];} else if(ci==2){cp=uCP[2];cc=uCC[2];} else if(ci==3){cp=uCP[3];cc=uCC[3];} else if(ci==4){cp=uCP[4];cc=uCC[4];}
      vec2 cpt=cp+(vec2(r2,r3)-0.5)*vec2(uCR*2.0,uCR*1.3);
      vec2 mid2=mix(tgt,cpt,0.5)+vec2((r3-0.5)*300.0,-80.0-r1*120.0);
      p=mix(mix(tgt,mid2,km),mix(mid2,cpt,km),km);
      p+=vec2(sin(uTime*0.9+aSeed*11.0),cos(uTime*0.7+aSeed*7.0))*sin(km*3.14159)*8.0;
      vEarth=mix(earthC,cc,smoothstep(0.15,0.7,km)); vEarthK=1.0;
      a=1.0-smoothstep(0.93,1.0,k2s);
      trn=sin(km*3.14159);
    }
  }
  vec2 toM=p-uMouse; float dm=length(toM);
  p+=(dm>0.001? toM/dm:vec2(0.0))*max(0.0,90.0-dm)*0.5*(1.0-k);
  gl_Position=vec4(p.x/uView.x*2.0-1.0, 1.0-p.y/uView.y*2.0, 0.0, 1.0);
  gl_PointSize=uPt*uPR*mix(1.0,0.55,k*step(uDir,0.0))*mix(1.0,0.85,k*step(0.0,uDir))*(1.0-uDim*0.45*trn);
  vec3 col=mix(aColor,aLang,smoothstep(0.3,0.85,k))*shade;
  if(uDir>0.0) col=mix(mix(aColor,aLang,smoothstep(0.1,0.5,k)),vEarth,vEarthK);
  if(uLight>0.5) col=clamp(vec3(1.0)-hue180(col),0.0,1.0);
  vColor=col;
  vAlpha=a*smoothstep(0.0,0.1,uK)*0.95*(1.0-uDim*trn);
}`,fe=`
varying vec3 vColor; varying float vAlpha;
void main(){
  vec2 pc=gl_PointCoord-0.5; float d=max(abs(pc.x),abs(pc.y));
  float a=d<0.5?1.0:0.0;
  if(a*vAlpha<0.02) discard;
  gl_FragColor=vec4(vColor, a*vAlpha);
}`,pe=`
attribute vec3 aColor; attribute float aSize; attribute float aCl; attribute float aId; attribute float aSeed;
uniform float uTime; uniform float uPR; uniform float uFocus; uniform float uHover; uniform float uOn;
varying vec3 vColor; varying float vAlpha; varying float vNode;
void main(){
  vec3 p=position; p.y+=sin(uTime*0.8+aSeed*30.0)*0.03;
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  gl_Position=projectionMatrix*mv;
  float dim=(uFocus<0.0||abs(aCl-uFocus)<0.5)?1.0:0.12;
  float hov=(aId>=0.0&&abs(aId-uHover)<0.5)?1.0:0.0;
  vNode=aId>=0.0?1.0:0.0;
  gl_PointSize=aSize*uPR*(16.0/-mv.z)*(1.0+hov*0.8);
  vColor=mix(aColor,vec3(1.0),hov*0.6);
  vAlpha=dim*uOn*(vNode>0.5?1.0:0.55+0.45*sin(uTime*1.3+aSeed*20.0));
}`,me=`
varying vec3 vColor; varying float vAlpha; varying float vNode;
void main(){
  float d=length(gl_PointCoord-0.5);
  float a=vNode>0.5? smoothstep(0.5,0.38,d)+smoothstep(0.5,0.0,d)*0.6 : smoothstep(0.5,0.0,d);
  if(a<0.02) discard;
  gl_FragColor=vec4(vColor*(vNode>0.5?1.0:1.1), a*vAlpha);
}`,he=`
attribute vec3 aColor; attribute float aCl; uniform float uFocus; uniform float uOn;
varying vec3 vColor; varying float vA;
void main(){ vColor=aColor; vA=((uFocus<0.0||abs(aCl-uFocus)<0.5)?0.35:0.04)*uOn; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,ge=`varying vec3 vColor; varying float vA; void main(){ gl_FragColor=vec4(vColor,vA); }`,_e=`
attribute vec3 aColor; attribute float aSize; uniform float uPR; uniform float uFade; uniform float uTime; attribute float aSeed;
varying vec3 vColor; varying float vA;
void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mv;
  gl_PointSize=aSize*uPR*(16.0/-mv.z)*(1.0+0.06*sin(uTime*2.0+aSeed*9.0)); vColor=aColor; vA=uFade; }`,ve=`
varying vec3 vColor; varying float vA; uniform float uLight;
const vec3 LK=vec3(1.0); mat3 H180(){return mat3(-0.574,0.426,0.426, 1.43,0.43,1.43, 0.144,0.144,-0.856);}
vec3 PRE(vec3 c){ vec3 sc=pow(clamp(c,0.0,1.0),vec3(1.0/2.2)); return pow(clamp(LK-H180()*sc,0.0,1.0),vec3(2.2)); }
void main(){ float d=length(gl_PointCoord-0.5)*2.0;
  float core=smoothstep(0.42,0.3,d); float ring=smoothstep(0.08,0.0,abs(d-0.62))*0.9; float glow=exp(-d*3.2)*0.9;
  vec3 c=mix(vColor,vec3(1.0),core*0.75)*(core+ring+glow);
  float a=max(max(core,ring),glow)*vA; if(a<0.02) discard; if(uLight>0.5){ c=PRE(mix(vColor,vec3(1.0),core*0.4)); a*=0.9; } gl_FragColor=vec4(c,a); }`,J=(e,t,n)=>Math.min(n,Math.max(t,e)),ye=(e,t,n)=>e+(t-e)*n,Y=(e,t,n,r)=>ye(e,t,1-Math.exp(-n*r)),X=`{.}.(.).;.=.<.>./.*.+.-.0.1.#.$.&.|.!.?.[.].:.%.=>.fn.if.&&.++.</>.sql.{}`.split(`.`),Z=(e,t,n)=>{let r=J((n-e)/(t-e),0,1);return r*r*(3-2*r)};function be(){let e=1024,t=document.createElement(`canvas`);t.width=e,t.height=e;let n=t.getContext(`2d`);n.fillStyle=`#fff`,n.textAlign=`center`,n.textBaseline=`middle`,[...L.map(e=>e.label),...X].forEach((e,t)=>{let r=t%8*128+64,i=Math.floor(t/8)*128+64,a=e.length>=4?38.4:e.length===3?46.08:e.length===2?58.88:76.8;n.font=`600 ${a}px "IBM Plex Mono", ui-monospace, monospace`,n.fillText(e,r,i)});let r=new A(t);return r.minFilter=s,r.generateMipmaps=!0,{tex:r,glyphStart:L.length,glyphCount:X.length}}function Q(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var $=new j,xe=class{constructor({canvasHost:e,caps:t,photoUrl:n,onLost:r,orbit:i=[]}){this.caps=t,this.host=e,this.mouse=new k(-9999,-9999),this.mouseN=new k,this.smoothMouse=new k,this.time=0,this.disposed=!1,this.photoAnchor=null,this.contactEl=null,this.heroEl=null,this.map=null,this.orbitItems=i,this.orbitListeners=new Set;let a=this.renderer=new D({antialias:!1,alpha:!1,powerPreference:`high-performance`});a.setPixelRatio(t.pixelRatio),a.setClearColor(0,1),a.toneMapping=4,a.toneMappingExposure=.85,a.domElement.className=`gl-canvas`,a.domElement.setAttribute(`aria-hidden`,`true`),e.appendChild(a.domElement),this.onLost=e=>{e.preventDefault(),F.remove(this.loop),r&&r()},a.domElement.addEventListener(`webglcontextlost`,this.onLost),this.atlas=be(),this.buildPlanet(),this.buildOrbit(),this.buildPhoto(n),this.composer=new ne(a),this.composer.addPass(new re(this.scene,this.camera)),this.bloom=new G(new k(256,256),t.isMobile?.45:.55,.45,.22),this.composer.addPass(this.bloom),this.composer.addPass(new ie),this.loop=this.loop.bind(this),this.onResize=this.onResize.bind(this),this.onMove=this.onMove.bind(this),window.addEventListener(`resize`,this.onResize),window.addEventListener(`pointermove`,this.onMove,{passive:!0}),this.onResize(),F.add(this.loop)}buildPlanet(){let n=this.caps;this.scene=new f,this.camera=new c(n.isMobile?55:42,1,.1,200),this.camera.position.set(0,.6,16),this.group=new _,this.scene.add(this.group);let r=new y(`#7C6BFF`),i=new y(`#FF3D7F`);this.coreU={uTime:{value:0},uAmp:{value:.3},uMouse:{value:new j(0,0,1)},uMouseK:{value:0},uPulse:{value:0},uA:{value:r},uB:{value:i},uDeep:{value:new y(`#1A0B2E`)},uFade:{value:1},uLight:{value:0},uAtlas:{value:this.atlas.tex},uGlyphStart:{value:this.atlas.glyphStart},uGlyphCount:{value:this.atlas.glyphCount}},this.core=new C(new e(2.3,n.isMobile?28:56),new p({uniforms:this.coreU,vertexShader:ae,fragmentShader:oe})),this.group.add(this.core),this.raysU={uTime:{value:0},uColor:{value:new y(`#9A7CFF`)},uHot:{value:new y(`#FF3D7F`)},uI:{value:n.reducedMotion?.24:.32}},this.rays=new C(new P(20,20),new p({uniforms:this.raysU,vertexShader:se,fragmentShader:ce,transparent:!0,depthWrite:!1,blending:2})),this.rays.renderOrder=-1,this.group.add(this.rays),this.shell=new t(new T(new e(3.05,2)),new l({color:new y(`#8F7CFF`),transparent:!0,opacity:.12,depthWrite:!1,blending:2})),this.group.add(this.shell);let a=[];[[.25,0,0,3.7,9],[-.55,.4,.2,4.15,5],[1.15,-.3,0,4.6,13],[Math.PI/2,0,0,3.4,3]].forEach(([e,t,n,r,i])=>{let o=new x(e,t,n);for(let e=0;e<160;e+=1){if(e%i===i-1)continue;let t=e/160*Math.PI*2,n=(e+.7)/160*Math.PI*2,s=new j(Math.cos(t)*r,0,Math.sin(t)*r).applyEuler(o),c=new j(Math.cos(n)*r,0,Math.sin(n)*r).applyEuler(o);a.push(s.x,s.y,s.z,c.x,c.y,c.z)}});let o=new O;o.setAttribute(`position`,new m(a,3)),this.rings=new t(o,new l({color:new y(`#6F8BFF`),transparent:!0,opacity:.45,depthWrite:!1,blending:2})),this.group.add(this.rings);let s=Q(2026),u=n.isMobile?2600:6e3,g=new Float32Array(u*3),v=new Float32Array(u*3),b=new Float32Array(u),S=new Float32Array(u),w=new Float32Array(u),E=L.map(e=>new y(e.cor)),D=L.map(e=>e.pct==null?6:Math.max(3,e.pct)),k=D.reduce((e,t)=>e+t,0),A=()=>{let e=s()*k;for(let t=0;t<D.length;t+=1)if(e-=D[t],e<=0)return t;return 0};for(let e=0;e<u;e+=1){let t=A(),r=s();if(e<L.length){let t=e/L.length*Math.PI*2,r=6.8+e%3*.9;g.set([Math.cos(t)*r,(e%2?1:-1)*(.6+e%4*.45),Math.sin(t)*r],e*3),b[e]=e,S[e]=n.isMobile?34:44;let i=E[e];v.set([i.r,i.g,i.b],e*3),w[e]=s();continue}let i=s()<.35,a=i?3.2+s()**1.6*3:4+s()**.7*16,o=s()*Math.PI*2,c=Math.acos(2*s()-1),l=i?1:.45;g.set([Math.sin(c)*Math.cos(o)*a,Math.cos(c)*a*l,Math.sin(c)*Math.sin(o)*a],e*3),r<.1?(b[e]=t,S[e]=9+s()*8):r<.32?(b[e]=this.atlas.glyphStart+Math.floor(s()*this.atlas.glyphCount),S[e]=6+s()*7):(b[e]=-1,S[e]=1.2+s()*(i?2:2.8));let u=s()<.1?new y(`#ffffff`):E[t];v.set([u.r,u.g,u.b],e*3),w[e]=s()}let M=new O;M.setAttribute(`position`,new h(g,3)),M.setAttribute(`aColor`,new h(v,3)),M.setAttribute(`aCell`,new h(b,1)),M.setAttribute(`aSize`,new h(S,1)),M.setAttribute(`aSeed`,new h(w,1)),this.partU={uTime:{value:0},uPR:{value:n.pixelRatio},uFade:{value:1},uAtlas:{value:this.atlas.tex},uLight:{value:0}},this.particles=new d(M,new p({uniforms:this.partU,vertexShader:le,fragmentShader:ue,transparent:!0,depthWrite:!1,blending:2})),this.particles.frustumCulled=!1,this.group.add(this.particles)}buildOrbit(){let e=this.orbitItems,n=e.length;if(this.orbitGroup=new _,this.group.add(this.orbitGroup),!n)return;let r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n),o=new Float32Array(n);this.orbitData=e.map((e,t)=>({a:t/n*Math.PI*2+.3,rr:5.2+t%3*.9,tilt:(t%4-1.5)*.35,speed:.05+t%3*.018,color:new y(e.cor)})),this.orbitData.forEach((e,t)=>{i.set([e.color.r,e.color.g,e.color.b],t*3),a[t]=(this.caps.isMobile?26:34)*(t%3==0?1.25:1),o[t]=t*1.7});let s=new O;s.setAttribute(`position`,new h(r,3)),s.setAttribute(`aColor`,new h(i,3)),s.setAttribute(`aSize`,new h(a,1)),s.setAttribute(`aSeed`,new h(o,1)),this.orbU={uPR:{value:this.caps.pixelRatio},uFade:{value:1},uTime:{value:0},uLight:{value:0}},this.orbPts=new d(s,new p({uniforms:this.orbU,vertexShader:_e,fragmentShader:ve,transparent:!0,depthWrite:!1,blending:2})),this.orbPts.frustumCulled=!1,this.orbitGroup.add(this.orbPts);let c=new Float32Array(n*2*2*3),u=new Float32Array(n*2*2*3),f=new O;f.setAttribute(`position`,new h(c,3)),f.setAttribute(`color`,new h(u,3)),this.orbitData.forEach((e,t)=>{let r=this.orbitData[(t+1)%n].color;u.set([e.color.r*.15,e.color.g*.15,e.color.b*.15,e.color.r,e.color.g,e.color.b,e.color.r,e.color.g,e.color.b,r.r,r.g,r.b],t*12)}),this.orbLinesMat=new l({vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1,blending:2}),this.orbLines=new t(f,this.orbLinesMat),this.orbLines.frustumCulled=!1,this.orbitGroup.add(this.orbLines),this.orbScreen=e.map(()=>({x:0,y:0,vis:0,z:0}))}onOrbit(e){return this.orbitListeners.add(e),()=>this.orbitListeners.delete(e)}updateOrbit(e,t){if(!this.orbPts)return;let n=this.orbPts.geometry.attributes.position,r=this.orbLines.geometry.attributes.position,i=this.orbitData.length,a=this.orbitData.map(t=>{let n=t.a+e*t.speed;return new j(Math.cos(n)*t.rr,Math.sin(n*1.3)*.6+t.tilt*t.rr*Math.sin(n),Math.sin(n)*t.rr)});a.forEach((e,t)=>{n.setXYZ(t,e.x,e.y,e.z);let o=a[(t+1)%i];r.array.set([0,0,0,e.x,e.y,e.z,e.x,e.y,e.z,o.x,o.y,o.z],t*12)}),n.needsUpdate=!0,r.needsUpdate=!0,this.orbU.uFade.value=t,this.orbU.uTime.value=e,this.orbLinesMat.opacity=.42*t,this.group.updateMatrixWorld(),a.forEach((e,n)=>{$.copy(e).applyMatrix4(this.orbitGroup.matrixWorld);let r=$.clone().applyMatrix4(this.camera.matrixWorldInverse).z;$.project(this.camera);let i=this.orbScreen[n];i.x=($.x*.5+.5)*this.w,i.y=(-$.y*.5+.5)*this.h,i.z=r,i.vis=t*+($.z<1)}),this.orbitListeners.forEach(e=>e(this.orbScreen))}buildPhoto(e){this.photoScene=new f,this.photoCam=new a(-1,1,1,-1,0,1),this.photoU={uOrigin:{value:new k},uSide:{value:400},uK:{value:1},uDir:{value:-1},uTime:{value:0},uView:{value:new k(1,1)},uPt:{value:3},uMouse:{value:new k(-9999,-9999)},uPR:{value:this.caps.pixelRatio},uPlanet:{value:new k},uPlanetR:{value:200},uRot:{value:0},uLight:{value:0},uTarget:{value:new k},uTargetR:{value:200},uEarth:{value:null},uEarthRot:{value:2.2},uK2:{value:0},uCP:{value:Array.from({length:5},()=>new k)},uCC:{value:Array.from({length:5},()=>new y)},uCR:{value:60},uDim:{value:0}};let t=atob(I),o=new Uint8Array(64800);for(let e=0;e<o.length;e+=1)o[e]=(t.charCodeAt(e>>3)>>7-(e&7)&1)*255;this.earthTex=new E(o,360,180,r,g),this.earthTex.flipY=!1,this.earthTex.minFilter=n,this.earthTex.magFilter=n,this.earthTex.wrapS=i,this.earthTex.needsUpdate=!0,this.photoU.uEarth.value=this.earthTex;let s=new Image;s.decoding=`async`,s.onload=()=>{if(this.disposed)return;let e=this.caps.isMobile?130:200;this.photoN=e;let t=document.createElement(`canvas`);t.width=e,t.height=e;let n=t.getContext(`2d`,{willReadFrequently:!0});n.drawImage(s,0,0,e,e);let r=n.getImageData(0,0,e,e).data,i=[],a=[],o=[],c=[],l=[],u=L.map(e=>new y(e.cor)),f=0;for(let t=0;t<e;t+=1)for(let n=0;n<e;n+=1){let r=(n+.5)/e-.5,i=(t+.5)/e-.5;r*r+i*i<=.25&&(f+=1)}let h=0,g=Math.PI*(3-Math.sqrt(5)),_=Q(77);for(let t=0;t<e;t+=1)for(let n=0;n<e;n+=1){let s=(n+.5)/e-.5,d=(t+.5)/e-.5;if(s*s+d*d>.25)continue;let p=(t*e+n)*4;i.push((n+.5)/e,(t+.5)/e,0),a.push(r[p]/255,r[p+1]/255,r[p+2]/255);let m=u[(n*7+t*13)%u.length];o.push(m.r,m.g,m.b),c.push(_()*100);let v=h*7919%f,y=1-2*(v+.5)/f,b=Math.sqrt(1-y*y),x=g*v;l.push(Math.cos(x)*b,y,Math.sin(x)*b),h+=1}let v=new O;v.setAttribute(`position`,new m(i,3)),v.setAttribute(`aColor`,new m(a,3)),v.setAttribute(`aLang`,new m(o,3)),v.setAttribute(`aSeed`,new m(c,1)),v.setAttribute(`aSph`,new m(l,3)),this.photo=new d(v,new p({uniforms:this.photoU,vertexShader:de,fragmentShader:fe,transparent:!0,depthWrite:!1,depthTest:!1})),this.photo.frustumCulled=!1,this.photoScene.add(this.photo)},s.src=e}setPhotoAnchor(e){this.photoAnchor=e}setProjectTarget(e){this.ptarget=e}setProjectPoints(e){this.ptargetPts=e}setContact(e){this.contactEl=e}planetScreen(){if(!this.group||!this.camera)return null;let e=new j;this.group.getWorldPosition(e);let t=this.camera.position.distanceTo(e),n=e.clone().project(this.camera),r=w.degToRad(this.camera.fov)/2,i=2.3*this.group.scale.x/(t*Math.tan(r))*(this.h/2);return{x:(n.x+1)/2*this.w,y:(1-n.y)/2*this.h,r:i}}setMap(e){if(this.map&&this.disposeMap(),!e)return;let{el:n,groups:r,items:i,onFrame:a}=e,o=Q(9),s=new f,l=new c(38,1,.1,100);l.position.set(0,3,15);let u=new _;s.add(u);let h=r.length,g=r.map((e,t)=>{let n=t/h*Math.PI*2+.4;return{a:n,v:new j(Math.cos(n)*8.2,[1.6,-1.4,1.1,-1.7,.3][t%5],Math.sin(n)*8.2),color:new y(e.cor)}}),v=[],b=[],x=[],S=[],C=[],w=[],T=[],E=[],D=[],k=(e,t,n,r,i)=>{v.push(e.x,e.y,e.z),b.push(t.r,t.g,t.b),x.push(n),S.push(r),C.push(i),w.push(o())},A=[];r.forEach((e,t)=>{let n=g[t],r=i.map((e,t)=>({it:e,idx:t})).filter(e=>e.it.g===t),a=r.length;k(n.v,n.color,40,t,-2);for(let e=0;e<420;e+=1){let e=o()**2.2*1.3,r=o()*Math.PI*2,i=Math.acos(2*o()-1);k(new j(n.v.x+Math.sin(i)*Math.cos(r)*e,n.v.y+Math.cos(i)*e*.8,n.v.z+Math.sin(i)*Math.sin(r)*e),n.color,1.5+o()*2.5,t,-1)}r.forEach(({idx:e},r)=>{let i=1-2*(r+.5)/Math.max(a,1),s=Math.sqrt(Math.max(0,1-i*i)),c=r*2.399963,l=1.9+o()*.8,u=new j(n.v.x+Math.cos(c)*s*l,n.v.y+i*l*.75,n.v.z+Math.sin(c)*s*l);A[e]=u,k(u,n.color,14,t,e),T.push(n.v.x,n.v.y,n.v.z,u.x,u.y,u.z),E.push(n.color.r,n.color.g,n.color.b,n.color.r,n.color.g,n.color.b),D.push(t,t);for(let e=0;e<34;e+=1){let e=o(),r=.12*(1-e)+.05;k(new j(n.v.x+(u.x-n.v.x)*e+(o()-.5)*r,n.v.y+(u.y-n.v.y)*e+(o()-.5)*r,n.v.z+(u.z-n.v.z)*e+(o()-.5)*r),n.color,1.2+o()*1.6,t,-1)}})});for(let e=0;e<900;e+=1){let e=3+o()*12,t=o()*Math.PI*2;k(new j(Math.cos(t)*e,(o()-.5)*7,Math.sin(t)*e),new y(`#F4F2EC`),1+o()*1.4,-9,-1)}let M=new O;M.setAttribute(`position`,new m(v,3)),M.setAttribute(`aColor`,new m(b,3)),M.setAttribute(`aSize`,new m(x,1)),M.setAttribute(`aCl`,new m(S,1)),M.setAttribute(`aId`,new m(C,1)),M.setAttribute(`aSeed`,new m(w,1));let N={uTime:{value:0},uPR:{value:this.caps.pixelRatio},uFocus:{value:-1},uHover:{value:-1},uOn:{value:0}},P=new d(M,new p({uniforms:N,vertexShader:pe,fragmentShader:me,transparent:!0,depthWrite:!1,blending:2}));P.frustumCulled=!1,u.add(P);let F=new O;F.setAttribute(`position`,new m(T,3)),F.setAttribute(`aColor`,new m(E,3)),F.setAttribute(`aCl`,new m(D,1));let I=new t(F,new p({uniforms:N,vertexShader:he,fragmentShader:ge,transparent:!0,depthWrite:!1,blending:2}));u.add(I),this.map={el:n,scene:s,cam:l,root:u,U:N,centers:g,nodes:A,onFrame:a,focus:-1,hover:-1,ry:.2,dragV:0,rx:0,camPos:new j(0,3,15),look:new j,screen:i.map(()=>({x:0,y:0,vis:0})),cScreen:r.map(()=>({x:0,y:0,vis:0}))}}mapFocus(e){this.map&&(this.map.focus=e)}mapDrag(e,t){this.map&&(this.map.dragV+=e*.004,this.map.rx=J(this.map.rx+t*.003,-.5,.5))}renderMap(e,t){let n=this.map,r=n.el.getBoundingClientRect(),i=r.bottom<0||r.top>this.h||r.width<10;if(r.width<10)return;let a=i?0:Z(this.h,this.h*.55,r.top)*Z(-r.height*.1,r.height*.4,r.bottom-r.height*.2);n.U.uOn.value=Y(n.U.uOn.value,a,4,e);let o=+!this.caps.reducedMotion;if(n.focus<0)n.ry+=e*.06*o+n.dragV;else{let t=n.centers[n.focus].a-Math.PI/2-n.ry;t=Math.atan2(Math.sin(t),Math.cos(t)),n.ry+=t*Math.min(1,e*3)+n.dragV}n.dragV*=.9,n.root.rotation.y=n.ry,n.root.rotation.x=Y(n.root.rotation.x,n.rx,4,e);let s=n.focus>=0?n.centers[n.focus].v:null,c=s?new j(0,s.y,8.2):new j(0,0,0),l=s?new j(0,s.y+1.2,15.5):new j(0,5,this.w<700?40:22);n.look.lerp(c,Math.min(1,e*3)),n.camPos.lerp(l,Math.min(1,e*3)),n.cam.position.copy(n.camPos),n.cam.lookAt(n.look),n.cam.aspect=r.width/r.height,n.cam.updateProjectionMatrix(),n.U.uTime.value=t,n.U.uFocus.value=n.focus,n.root.updateMatrixWorld();let u=-1,d=576,f=this.mouse.x-r.left,p=this.mouse.y-r.top;if(n.nodes.forEach((e,t)=>{if(!e)return;$.copy(e).applyMatrix4(n.root.matrixWorld);let i=n.cam.position.distanceTo($);$.project(n.cam);let a=n.screen[t];a.x=($.x*.5+.5)*r.width,a.y=(-$.y*.5+.5)*r.height,a.vis=+($.z<1),a.sc=r.height/900*(19/i),a.d=i;let o=a.x-f,s=a.y-p,c=o*o+s*s;a.vis&&c<d&&(d=c,u=t)}),n.centers.forEach((e,t)=>{$.copy(e.v).applyMatrix4(n.root.matrixWorld).project(n.cam);let i=n.cScreen[t];i.x=($.x*.5+.5)*r.width,i.y=(-$.y*.5+.5)*r.height,i.vis=+($.z<1)}),n.hover=u,n.U.uHover.value=u,n.rect=r,i){n.U.uOn.value=0;return}n.onFrame&&n.onFrame(n.screen,n.cScreen,u,n.U.uOn.value);let m=this.renderer,h=this.h-r.bottom;m.setScissorTest(!0),m.setScissor(r.left,h,r.width,r.height),m.setViewport(r.left,h,r.width,r.height),m.render(n.scene,n.cam),m.setScissorTest(!1),m.setViewport(0,0,this.w,this.h)}disposeMap(){let e=this.map;e&&(e.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}),this.map=null)}onMove(e){this.mouse.set(e.clientX,e.clientY),this.mouseN.set(e.clientX/this.w*2-1,-(e.clientY/this.h)*2+1)}onResize(){this.w=window.innerWidth,this.h=window.innerHeight,this.renderer.setSize(this.w,this.h,!1),this.composer.setSize(this.w,this.h),this.camera.aspect=this.w/this.h,this.camera.updateProjectionMatrix(),this.photoU.uView.value.set(this.w,this.h)}loop(e){if(this.disposed)return;let t=this.caps.reducedMotion?.3:1;this.time+=e;let n=this.time*t,r=this.h,i=this.w>900,a=document.documentElement.classList.contains(`light`);a!==this.themeLight&&this.applyTheme(a);let o=1,s=0,c=null;if(this.photoAnchor){c=this.photoAnchor.getBoundingClientRect();let e=(c.top+c.height/2-r/2)/r;if(o=e>0?J((e-.15)/.6,0,1):0,s=e<0?J((-e-.3)/.45,0,1):0,this.asciiEl||(this.asciiEl=document.querySelector(`.ascii-frame`)),this.asciiEl&&e<0){let e=this.asciiEl.getBoundingClientRect(),t=e.top+e.height/2,n=c.top+c.height/2,i=Math.max(r*.5,t-n),a=r*.2+i,o=r*.55;s=J((a-t)/Math.max(1,a-o),0,1),this.asciiRect=e,this.asciiEl.style.setProperty(`--absorb`,(Math.sin(s*Math.PI)*(s>.6?1:.3)).toFixed(3));let l=0,u=this.ptarget?this.ptarget.getBoundingClientRect():null;if(u&&s>=.999){let e=Math.max(r*.3,u.top-t),n=r*.42+e,i=this.ptargetPts?-r*.32:r*.12;l=J((n-u.top)/Math.max(1,n-i),0,1)}this.kMap=this.caps.reducedMotion?+(l>.5):l,this.asciiEl.style.setProperty(`--form`,this.photo?(Z(.82,1,s)*(1-Z(0,.18,this.kMap))).toFixed(3):`1`),this.kMap>0&&this.asciiEl.style.setProperty(`--absorb`,(Math.sin(Math.min(1,this.kMap*3)*Math.PI)*.6).toFixed(3))}this.caps.reducedMotion&&(o=+(o>.5),s=+(s>.5))}let l=0;if(this.contactEl){let e=this.contactEl.getBoundingClientRect();l=i?Z(r*.95,r*.25,e.top):0}let u=s>0?0:Z(.8,1,o),d=Math.max(u,l),f=l>u?i?6.2:0:i?3.6:0,p=l>u?i?-.6:2.2:i?0:3.4,m=l>u?-3:i?0:-6;this.group.position.x=Y(this.group.position.x,f,3,e),this.group.position.y=Y(this.group.position.y,p,3,e),this.group.position.z=Y(this.group.position.z,m,3,e),this.coreU.uFade.value=d,this.partU.uFade.value=d,this.raysU.uI.value=(this.caps.reducedMotion?.24:.32)*d,this.shell.material.opacity=.12*d,this.rings.material.opacity=.45*d,this.core.visible=d>.01,this.smoothMouse.x=Y(this.smoothMouse.x,this.mouseN.x,3,e),this.smoothMouse.y=Y(this.smoothMouse.y,this.mouseN.y,3,e),this.group.rotation.y=this.smoothMouse.x*.25,this.group.rotation.x=-this.smoothMouse.y*.12,this.core.rotation.y+=e*.06*t,this.shell.rotation.y-=e*.03*t,this.rings.rotation.y+=e*.08*t,this.particles.rotation.y+=e*.01*t,this.rays.quaternion.copy(this.camera.quaternion),this.coreU.uTime.value=n,this.raysU.uTime.value=n,this.partU.uTime.value=n,this.coreU.uMouse.value.set(this.smoothMouse.x,this.smoothMouse.y,.6).normalize(),this.coreU.uMouseK.value=Y(this.coreU.uMouseK.value,u>.5?.8:0,3,e),this.updateOrbit(n,u);let h=this.renderer;h.setClearColor(a?65794:0,1),d>.005?this.composer.render(e):(h.setRenderTarget(null),h.clear()),h.autoClear=!1,this.map&&this.renderMap(e,n);let g=!!this.ptarget&&s>=.999&&this.kMap>0&&this.kMap<.999;if(this.photo&&c&&(g||(o<.999||s>0||c.bottom>-r*.6&&c.top<r*1.4)&&s<.999)){let e=this.photoU,t=s===0;if(e.uK.value=t?o:s,e.uDir.value=g?2:t?-1:1,e.uK2.value=g?this.kMap:0,g){let t=this.ptarget.getBoundingClientRect(),n=[`#FF6A1A`,`#FF3D7F`,`#2EF2B5`,`#8F7CFF`,`#F4F2EC`],r=this.ptargetPts?this.ptargetPts():null;for(let i=0;i<5;i+=1)r&&r[i]?e.uCP.value[i].set(r[i].x,r[i].y):e.uCP.value[i].set(t.left+t.width/2,t.top+t.height/2),e.uCC.value[i].set(n[i]);e.uCR.value=r?r.r||Math.max(16,t.width*.03):t.width/2}this.photoAnchor.style.setProperty(`--k`,e.uK.value.toFixed(3)),e.uOrigin.value.set(c.left,c.top),e.uSide.value=c.width,e.uPt.value=Math.max(1.5,c.width/this.photoN*1.35),e.uTime.value=n,e.uMouse.value.copy(this.mouse),e.uLight.value=+!!a,e.uDim.value=this.w<1100?.8:.55,$.set(0,0,0).applyMatrix4(this.group.matrixWorld);let r=this.camera.position.distanceTo($);if($.project(this.camera),e.uPlanet.value.set(($.x*.5+.5)*this.w,(-$.y*.5+.5)*this.h),e.uPlanetR.value=2.45/(r*Math.tan(this.camera.fov*Math.PI/360))*(this.h/2),e.uRot.value=this.core.rotation.y,this.asciiRect){let t=this.asciiRect;e.uTarget.value.set(t.left+t.width/2,t.top+t.height/2),e.uTargetR.value=Math.min(t.width,t.height)*.46,e.uEarthRot.value=parseFloat(this.asciiEl.dataset.rot||`2.2`)}h.render(this.photoScene,this.photoCam)}else this.photoAnchor&&this.photoAnchor.style.setProperty(`--k`,s>=.999?`1`:`0`);h.autoClear=!0}setTheme(e){this.coreU&&(this.coreU.uB.value.set(e.b),this.coreU.uA.value.set(e.v).lerp(new y(`#7C6BFF`),.25))}applyTheme(e){this.themeLight=e;let t=e=>{let t=e.clone().convertLinearToSRGB(),n=t.r,r=t.g,i=t.b,a=e=>Math.max(0,Math.min(1,e));return new y(a(1+.574*n-1.43*r-.144*i),a(1-.426*n-.43*r-.144*i),a(1-.426*n-1.43*r+.856*i)).convertSRGBToLinear()};this.coreU.uLight.value=+!!e,this.partU.uLight.value=+!!e,this.orbU.uLight.value=+!!e;let n=e?1:2;[this.particles,this.orbPts].forEach(e=>{e?.material&&(e.material.blending=n,e.material.needsUpdate=!0)}),this.baseCols||(this.baseCols={shell:this.shell.material.color.clone(),rings:this.rings.material.color.clone()}),[[`shell`,.12,.22],[`rings`,.45,.35]].forEach(([r,i,a])=>{let o=this[r].material;o.color.copy(e?t(this.baseCols[r]):this.baseCols[r]),o.opacity=e?a:i,o.blending=n,o.needsUpdate=!0}),this.orbLinesMat&&(this.orbLinesMat.blending=n,this.orbLinesMat.opacity=e?.3:.5,this.orbLinesMat.needsUpdate=!0),this.raysBase=this.raysBase??this.raysU.uI.value,this.raysU.uI.value=e?0:this.raysBase,this.rays.visible=!e,this.bloom.enabled=!e,this.renderer.toneMapping=e?0:4,this.renderer.toneMappingExposure=e?1:.85}dispose(){this.disposed||(this.disposed=!0,F.remove(this.loop),window.removeEventListener(`resize`,this.onResize),window.removeEventListener(`pointermove`,this.onMove),this.renderer.domElement.removeEventListener(`webglcontextlost`,this.onLost),this.disposeMap(),[this.scene,this.photoScene].forEach(e=>e.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})),this.atlas.tex.dispose(),this.earthTex&&this.earthTex.dispose(),this.bloom.dispose(),this.composer.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove())}};export{xe as Stage};