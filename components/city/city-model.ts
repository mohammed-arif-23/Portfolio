import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { createMaterials } from './city-materials';

type Materials = ReturnType<typeof createMaterials>;
type Point = readonly [number, number, number];

export const DISTRICT_X = [-5.5, 0, 5.5];
const baseY = -.09;

function coordinates(points: Point[]) {
  return points.map(([x, y, z]) => new T.Vector3(x, y, z));
}

export function createCity(material: Materials) {
  const world = new T.Group();
  const cube = new T.BoxGeometry();
  const roundedCube = new RoundedBoxGeometry(1, 1, 1, 2, .035);
  const leaf = new T.IcosahedronGeometry(1, 1);
  const cylinder = new T.CylinderGeometry(1, 1, 1, 10);
  for (const geometry of [cube, roundedCube, leaf, cylinder]) {
    geometry.setAttribute('uv1', geometry.attributes.uv.clone());
  }

  const batchMap = new Map<T.BufferGeometry, Map<T.Material, T.Matrix4[]>>();
  const form = new T.Object3D();
  function instance(
    shape: T.BufferGeometry, surface: T.Material, position: Point, scale: Point, spin = 0,
  ) {
    let surfaces = batchMap.get(shape);
    if (!surfaces) {
      surfaces = new Map();
      batchMap.set(shape, surfaces);
    }
    let placements = surfaces.get(surface);
    if (!placements) {
      placements = [];
      surfaces.set(surface, placements);
    }
    form.position.set(...position);
    form.scale.set(...scale);
    form.rotation.set(0, spin, 0);
    form.updateMatrix();
    placements.push(form.matrix.clone());
  }
  const box = (surface: T.Material, position: Point, size: Point) => instance(cube, surface, position, size);
  const rounded = (surface: T.Material, position: Point, size: Point) => instance(roundedCube, surface, position, size);
  const boxOn = (parent: T.Group, surface: T.Material, position: Point, size: Point) => {
    const mesh = new T.Mesh(cube, surface);
    mesh.position.set(...position);
    mesh.scale.set(...size);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  box(material.paving, [0, baseY, -7.1], [71, .13, 43]);
  box(material.asphalt, [0, -.022, 3.49], [70, .048, 1.21]);
  box(material.paving, [0, .01, 2.77], [70, .085, .38]);
  box(material.cream, [0, .027, 4.16], [70, .075, .31]);
  box(material.sand, [0, -.035, -3.6], [70, .07, 1.16]);
  box(material.asphalt, [0, -.023, -5.29], [65, .045, 1.57]);
  box(material.asphalt, [-9.86, -.022, -5.2], [1.21, .046, 23.8]);
  box(material.asphalt, [9.86, -.022, -5.2], [1.21, .046, 23.8]);

  for (let i = 0; i < 62; i++) {
    const x = -22 + i * .72;
    box(material.trim, [x, .012, 3.49], [.25, .012, .022]);
    box(material.trim, [x, .012, -5.29], [.26, .012, .024]);
  }
  for (const x of [-6.7, -1.48, 4.03, 8.2]) {
    for (let line = 0; line < 5; line++) {
      box(material.cream, [x, .013, 3.1 + line * .18], [.54, .013, .051]);
    }
  }

  const contactTexture = (() => {
    const size = 48;
    const rgba = new Uint8Array(size * size * 4);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = Math.abs(2 * x / (size - 1) - 1), v = Math.abs(2 * y / (size - 1) - 1);
        const fade = 1 - T.MathUtils.smoothstep(Math.max(u, v), .08, .99);
        rgba.set([72, 54, 42, Math.round(116 * fade)], (y * size + x) * 4);
      }
    }
    const texture = new T.DataTexture(rgba, size, size, T.RGBAFormat);
    texture.magFilter = texture.minFilter = T.LinearFilter;
    texture.colorSpace = T.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  })();
  const shadowGeometry = new T.PlaneGeometry();
  const contact = new T.MeshBasicMaterial({ map: contactTexture, transparent: true, depthWrite: false });
  for (const x of DISTRICT_X) {
    const shadow = new T.Mesh(shadowGeometry, contact);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(x + .26, .019, -.23);
    shadow.scale.set(5.9, 4.26, 1);
    world.add(shadow);
  }

  const roofs: T.Group[] = [];
  const panels: T.Group[] = [];
  const accent = [material.green, material.green, material.orange];
  const floors = [2, 3, 2];
  DISTRICT_X.forEach((x, district) => {
    const height = [2.45, 3.26, 2.72][district];
    const width = [4.52, 4.35, 4.52][district];
    const front = 1.12;
    const back = -1.92;

    rounded(material.plinth, [x, .1, -.22], [width + .28, .2, 3.8]);
    box(material.concrete, [x, .24, 1.13], [width + .2, .16, 1.58]);
    box(material.cream, [x, .17, 2.04], [width + .07, .12, .45]);
    box(material.paving, [x, .086, 2.34], [width + .1, .09, .38]);
    box(material.cream, [x, height * .5 + .24, back], [width, height, .24]);
    box(material.concrete, [x - width / 2 + .1, height * .5 + .24, -.35], [.2, height, 3.08]);
    box(material.concrete, [x + width / 2 - .08, height * .5 + .24, -.38], [.17, height, 3.02]);

    // Deep window reveals make the facades read as physical walls.
    for (let floor = 0; floor < floors[district]; floor++) {
      const top = height * (floor + 1) / floors[district] + .25;
      const bottom = height * floor / floors[district] + .25;
      const level = (top + bottom) / 2;
      box(material.cream, [x, top, -.2], [width + .1, .13, 3.0]);
      box(material.dark, [x, level, front - .055], [width - .2, (top - bottom) - .2, .105]);
      for (let bay = 0; bay < 7; bay++) {
        const bx = x + (bay - 3) * (width / 7);
        const glass = (bay + district + floor) % 4 === 0 ? material.glassLit : material.glass;
        box(glass, [bx, level, front + .009], [width / 7 - .058, (top - bottom) - .29, .035]);
        box(accent[district], [bx - width / 14, level, front + .05], [.05, (top - bottom) - .11, .075]);
        if (floor === 0) box(material.trim, [bx, .31, front + .17], [width / 7 - .08, .09, .2]);
      }
    }

    const canopyHeight = district === 1 ? 1.62 : 1.34;
    box(accent[district], [x, canopyHeight, 1.71], [width + .14, .12, .99]);
    box(material.trim, [x, canopyHeight - .084, 1.84], [width + .07, .045, .72]);
    for (const offset of [-width / 2 + .13, -.63, .82, width / 2 - .13]) {
      box(accent[district], [x + offset, canopyHeight / 2 + .15, 2.08], [.09, canopyHeight - .26, .09]);
    }

    if (district === 0) {
      for (let pier = 0; pier < 6; pier++) {
        const px = x - 1.84 + pier * .72;
        box(material.trim, [px, 1.92, 1.22], [.22, 1.12, .25]);
      }
      box(material.cream, [x - 1.62, 1.5, -.57], [.65, 2.62, 1.41]);
      box(material.concrete, [x - 1.62, 2.87, -.57], [.75, .16, 1.52]);
    } else if (district === 1) {
      box(material.cream, [x + .47, 2.37, 1.25], [1.78, 1.5, .22]);
      for (let fin = 0; fin < 12; fin++) {
        box(material.green, [x - .28 + fin * .135, 2.36, 1.43], [.047, 1.34, .23]);
      }
      box(material.cream, [x - .61, 1.52, 1.99], [2.44, .3, .25]);
    } else {
      for (let fin = 0; fin < 13; fin++) {
        box(material.orange, [x - 2.05 + fin * .26, 2.15, 1.27], [.064, 1.37, .23]);
      }
      const upperBay = boxOn(world, material.glassLit, [x + 1.48, 2.17, 1.34], [1.26, .93, .32]);
      upperBay.castShadow = false;
      box(material.dark, [x + 1.48, 2.68, 1.27], [1.4, .083, .53]);
    }

    const roof = new T.Group();
    roof.position.set(x, height + .35, -.36);
    world.add(roof);
    roofs.push(roof);
    boxOn(roof, material.cream, [0, 0, 0], [width + .22, .15, 3.5]);
    boxOn(roof, material.concrete, [0, .13, -1.67], [width + .22, .2, .14]);
    boxOn(roof, material.cream, [0, .13, 1.67], [width + .22, .2, .14]);
    boxOn(roof, material.concrete, [-width / 2 - .04, .13, 0], [.14, .2, 3.24]);
    boxOn(roof, material.concrete, [width / 2 + .04, .13, 0], [.14, .2, 3.24]);
    const utilityX = district === 1 ? .55 : -.72;
    boxOn(roof, material.trim, [utilityX, .27, -.65], [1.08, .34, .71]);
    boxOn(roof, material.glass, [utilityX, .45, -.65], [.84, .065, .57]);
    for (let vent = 0; vent < 4; vent++) {
      boxOn(roof, material.dark, [utilityX + vent * .15 - .23, .49, -.65], [.045, .045, .52]);
    }
    if (district === 2) {
      for (let roofPanel = 0; roofPanel < 3; roofPanel++) {
        const collector = boxOn(roof, material.glass, [roofPanel * .47 + .15, .23, .66], [.39, .05, .7]);
        collector.rotation.x = -.21;
      }
    }
    roofs[district].userData.restY = roof.position.y;

    const parts = new T.Group();
    parts.visible = false;
    parts.position.set(x, 1.02, 2.89);
    world.add(parts);
    panels.push(parts);
    for (let part = 0; part < 3; part++) {
      const layer = new T.Group();
      const center = (part - 1) * 1.02;
      layer.position.set(center, part * .13, -part * .25);
      parts.add(layer);
      const inset = district === 0 && part === 0 ? .57 : .91;
      boxOn(layer, accent[district], [0, 0, -.06], [inset + .09, 1.06, .08]);
      const plate = new T.Mesh(new T.PlaneGeometry(inset, .94), material.sheet);
      plate.position.z = -.01;
      layer.add(plate);
      for (let row = 0; row < 4; row++) {
        const line = (row === 0 ? .75 : .43 + .1 * ((row + part) % 3)) * inset;
        const paint = row === part + 1 ? material.signal : material.panelInk;
        boxOn(layer, paint, [(line - inset) * .5 + .11, .28 - row * .17, .006], [line - .08, .035 + (row === 0 ? .027 : 0), .019]);
      }
    }
  });

  for (let i = 0; i < 13; i++) {
    const x = (i - 6) * 1.34;
    const height = [.48, .68, .97, 1.32, .79][(i * 3) % 5];
    box(i % 3 === 0 ? material.trim : material.concrete, [x, height / 2, -3.42], [1.01, height, .8]);
    box(material.cream, [x, height + .04, -3.42], [1.06, .08, .86]);
    for (let row = 0; row < Math.floor(height / .3); row++) {
      for (let column = 0; column < 3; column++) {
        box(material.glass, [x + (column - 1) * .26, .22 + row * .28, -2.998], [.132, .14, .037]);
      }
    }
  }

  // Surround the districts with ordinary city blocks so the route reads as one neighborhood.
  for (let block = 0; block < 3; block++) {
    const z = -8.5 - block * 4.2;
    box(material.asphalt, [0, -.023, z - 2.83], [63, .046, 1.09]);
    for (let lot = 0; lot < 13; lot++) {
      if ((lot + block * 2) % 7 === 0) continue;
      const x = (lot - 6) * 3.45 + (block % 2) * .81;
      const width = 1.48 + ((lot * 5 + block) % 6) * .18;
      const height = 1.04 + ((lot * 17 + block * 13) % 11) * .34;
      const tone = [material.cream, material.trim, material.concrete, material.plinth][(lot + block) % 4];
      box(tone, [x, height * .5, z], [width, height, 1.54]);
      box(material.concrete, [x, height + .048, z], [width + .085, .096, 1.63]);
      box(material.edge, [x + .22, height + .17, z - .29], [.55, .24, .53]);
      for (let story = 0; story < Math.floor(height / .37); story++) {
        for (let windowIndex = 0; windowIndex < 4; windowIndex++) {
          const offset = (windowIndex - 1.5) * width / 4.4;
          box(material.glass, [x + offset, .28 + story * .34, z + .775], [.17, .13, .022]);
        }
      }
    }
  }

  for (const x of [-14, 13, 16.3]) {
    box(material.trim, [x, .92, .37], [2.58, 1.84, 2.67]);
    box(material.cream, [x, 1.91, .37], [2.71, .14, 2.74]);
    for (let bay = 0; bay < 5; bay++) {
      box(material.glass, [x + (bay - 2) * .45, 1.11, 1.72], [.29, .32, .036]);
      box(material.glass, [x + (bay - 2) * .45, .55, 1.72], [.29, .37, .036]);
    }
  }

  let seed = 1909;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const plant = (x: number, z: number, height: number, choice: number) => {
    const crown = height * .3;
    rounded(material.edge, [x, .055, z], [.58, .13, .55]);
    box(material.sand, [x, .127, z], [.52, .065, .5]);
    instance(cylinder, material.bark, [x, height * .39, z], [.035, height * .69, .035]);
    for (let j = 0; j < 10; j++) {
      const theta = next() * 2 * Math.PI;
      const offset = Math.sqrt(next()) * crown * .82;
      const size = crown * (.43 + next() * .42);
      instance(leaf, material.foliage[(choice + j % 2) % material.foliage.length],
        [x + Math.cos(theta) * offset, height * (.68 + next() * .36), z + Math.sin(theta) * offset],
        [size, size * (.75 + next() * .22), size], theta);
    }
  };
  plant(-8.06, 1.06, 1.65, 1);
  plant(-3.0, 1.7, 1.84, 2);
  plant(-2.38, -.69, 1.3, 0);
  plant(2.75, 1.52, 1.58, 1);
  plant(3.02, -.87, 1.27, 0);
  plant(8.02, 1.05, 1.74, 2);
  plant(-6.9, -2.63, 1.4, 2);
  plant(-3.86, -2.56, 1.2, 0);
  plant(3.84, -2.47, 1.33, 1);
  plant(7.1, -2.62, 1.55, 0);
  plant(-8.29, 4.02, .92, 0);
  plant(8.48, 4.00, .86, 1);
  for (const x of [-14.3, -11.2, -7.05, -2.6, 1.57, 5.85, 10.17, 13.9]) {
    plant(x, -6.56, 1.18 + next() * .55, 0);
    plant(x + .9, 4.3, 1.28 + next() * .73, 1);
  }

  for (const x of [-8.21, -3.55, 1.79, 7.53]) {
    instance(cylinder, material.dark, [x, .49, 2.72], [.026, .95, .026]);
    box(material.dark, [x, .965, 2.58], [.06, .03, .27]);
    box(material.screen, [x, .935, 2.49], [.107, .05, .15]);
  }
  for (const [x, z, tone] of [[-7.5, 3.79, 0], [-2.32, 3.18, 1], [4.85, 3.78, 2], [7.15, 3.23, 0]]) {
    rounded([material.dark, material.orange, material.cream][tone], [x, .14, z], [.58, .16, .29]);
    rounded(material.glass, [x - .032, .25, z], [.31, .13, .25]);
    for (const dx of [-.16, .17]) {
      for (const dz of [-.15, .15]) {
        instance(cylinder, material.dark, [x + dx, .073, z + dz], [.056, .059, .056], 0);
        box(material.screen, [x + .287, .15, z + dz * .74], [.025, .044, .064]);
      }
    }
  }
  for (const [x, z, tint] of [[-7.38, 2.08, 0], [-5.29, 2.24, 1], [-.91, 2.48, 0], [.85, 2.23, 2], [4.2, 2.36, 0], [6.66, 2.48, 1]]) {
    rounded([material.cream, material.orange, material.dark][tint], [x, .171, z], [.115, .155, .083]);
    instance(leaf, material.trim, [x, .282, z], [.049, .052, .045]);
    for (const dx of [-.027, .027]) {
      box(material.dark, [x + dx, .057, z], [.032, .115, .034]);
    }
  }

  const path = new T.CatmullRomCurve3(coordinates([
    [-8.9, .061, 3.03], [-6.7, .064, 2.95], [-5.65, .085, 2.61], [-5.08, .17, 2.21],
    [-4.17, .073, 2.68], [-2.5, .065, 2.94], [-1.05, .074, 2.67], [-.35, .17, 2.25],
    [.65, .073, 2.65], [2.04, .065, 2.89], [3.8, .07, 2.73], [5.36, .17, 2.24],
    [6.29, .072, 2.72], [7.31, .064, 3.02], [8.9, .062, 3.13],
  ]), false, 'centripetal');
  const line = new T.Mesh(new T.TubeGeometry(path, 105, .023, 7, false), material.signal);
  world.add(line);
  const signal = new T.Mesh(new T.SphereGeometry(.071, 12, 9), material.signal);
  world.add(signal);

  for (const [shape, surfaces] of batchMap) {
    for (const [surface, matrices] of surfaces) {
      const mesh = new T.InstancedMesh(shape, surface, matrices.length);
      matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
      mesh.instanceMatrix.needsUpdate = true;
      mesh.castShadow = surface !== material.glass && surface !== material.paving && surface !== material.asphalt;
      mesh.receiveShadow = true;
      world.add(mesh);
    }
  }

  return { world, path, signal, roofs, panels };
}
