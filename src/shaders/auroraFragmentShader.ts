export const auroraFragmentShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  varying vec3 vNormal;

  uniform float uTime;
  uniform float uSpeed;
  uniform vec3 uColorA;     // Base color (e.g. magenta, deep purple, or emerald)
  uniform vec3 uColorB;     // Mid color (e.g. pink, violet, or cyan)
  uniform vec3 uColorC;     // Highlight color (e.g. bright rose, neon green, or golden)
  uniform float uIntensity; // Overall brightness multiplier
  uniform float uCurtainScale;
  uniform float uOpacity;

  // 2D Hash function
  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  // Simplex-style Gradient Noise
  float gnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(mix(dot(hash2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
                   dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
               mix(dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
                   dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x), u.y);
  }

  // Fractal Brownian Motion for swirling celestial mist
  float fbm(vec2 p) {
    float total = 0.0;
    float amplitude = 0.5;
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < 4; i++) {
      total += amplitude * (gnoise(p) * 0.5 + 0.5);
      p = rot * p * 2.0 + vec2(100.0);
      amplitude *= 0.5;
    }
    return total;
  }

  void main() {
    float t = uTime * uSpeed * 0.15;

    // Scale horizontal coordinates for vertical streak density
    vec2 uvCoord = vec2(vUv.x * uCurtainScale, vUv.y);

    // Dynamic wave shift to simulate auroral ribbons dancing across the ionosphere
    float shift = fbm(vec2(vUv.x * 2.5 - t * 0.3, t * 0.2)) * 0.8;
    
    // Vertical curtain ribbons: high frequency sine modulated by fbm noise
    float curtain1 = sin(uvCoord.x * 3.14159 * 4.0 + shift * 5.0 + t);
    curtain1 = smoothstep(0.1, 0.9, curtain1 * 0.5 + 0.5);

    float curtain2 = sin(uvCoord.x * 3.14159 * 7.5 - shift * 3.0 - t * 1.4);
    curtain2 = smoothstep(0.2, 0.8, curtain2 * 0.5 + 0.5);

    float auroralPillars = mix(curtain1, curtain2, 0.5);

    // Swirling ethereal cloudiness
    float clouds = fbm(vec2(vUv.x * 3.0 + t * 0.4, vUv.y * 2.0 - t * 0.2));

    // Combine pillars and clouds
    float energy = (auroralPillars * 0.65 + clouds * 0.55);

    // Natural atmospheric vertical falloff:
    // Bottom fades softly into the terrain/horizon,
    // Mid-section has intense glowing ion excitation,
    // Top feathers gently into outer space.
    float bottomFade = smoothstep(0.02, 0.28, vUv.y);
    float topFade = smoothstep(1.0, 0.55, vUv.y);
    float verticalShape = bottomFade * topFade;

    // Additional subtle edge softness along ribbon sides
    float edgeFade = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x);

    // Blend the 3 harmonious colors across height & energy
    vec3 col = mix(uColorA, uColorB, smoothstep(0.1, 0.65, vUv.y + energy * 0.3));
    col = mix(col, uColorC, smoothstep(0.45, 0.95, energy * 1.2));

    // Calculate alpha and add glow
    float alpha = energy * verticalShape * edgeFade * uOpacity;
    alpha = clamp(alpha * uIntensity, 0.0, 1.0);

    // Slight additive boost in dense areas
    col += uColorC * pow(energy, 2.5) * 0.4 * verticalShape;

    gl_FragColor = vec4(col, alpha);
  }
`;
