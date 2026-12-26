import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import {
  Material,
  Mesh,
  type BufferGeometry,
  type Group,
  type Object3D,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** Everything about how a material looks, so equal ones can share a draw. */
function looksOf(material: Material): string {
  return JSON.stringify({ ...material.toJSON(), uuid: null });
}

type Block = Mesh<BufferGeometry, Material>;

/** Whether an object is a mesh with one material, the right way round. */
function isBlock(object: Object3D): object is Block {
  return (
    object instanceof Mesh &&
    object.material instanceof Material &&
    object.matrixWorld.determinant() > 0
  );
}

/**
 * The blocks under `root`, in groups that look alike. A mesh of several
 * materials, or a mirrored one (whose faces would turn inside out), can't be
 * merged and has no place on a board, so it is an error.
 */
function alikeBlocks(root: Group): Block[][] {
  const byLooks = new Map<string, Block[]>();
  root.traverse((object) => {
    if (isBlock(object)) {
      const looks = looksOf(object.material);
      const blocks = byLooks.get(looks);
      if (blocks === undefined) byLooks.set(looks, [object]);
      else blocks.push(object);
    } else if (object instanceof Mesh) {
      throw new Error("A still block is mirrored or has several materials");
    }
  });
  return [...byLooks.values()];
}

/** One geometry of all the blocks, each in its place on the board. */
function mergedGeometry(blocks: readonly Block[]): BufferGeometry {
  const placed = blocks.map(({ geometry, matrixWorld }) => {
    const copy = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    return copy.applyMatrix4(matrixWorld);
  });
  const merged = mergeGeometries(placed);
  for (const geometry of placed) geometry.dispose();
  return merged;
}

/**
 * Draws its children, which never move or change, in a few draw calls: one
 * for each material rather than one for each block. The board redraws while
 * its marker spins, so its hundreds of blocks would otherwise keep the main
 * thread busy. The children stay in the scene, unseen, to be pointed at.
 */
export function StillBlocks({ children }: { children: ReactNode }) {
  const blocks = useRef<Group>(null);
  const drawn = useRef<Group>(null);
  const invalidate = useThree((s) => s.invalidate);

  useLayoutEffect(() => {
    const root = blocks.current;
    const into = drawn.current;
    if (root === null || into === null) return undefined;
    root.updateWorldMatrix(true, true);
    const merged = alikeBlocks(root).map(
      (same) => new Mesh(mergedGeometry(same), same[0]?.material)
    );
    into.add(...merged);
    root.visible = false;
    // Every frame would otherwise visit every block to see if it moved.
    root.updateMatrixWorld = () => undefined;
    invalidate();
    return () => {
      into.clear();
      for (const mesh of merged) mesh.geometry.dispose();
      // Back to the class's own method.
      Reflect.deleteProperty(root, "updateMatrixWorld");
      root.visible = true;
    };
  }, [invalidate]);

  return (
    <>
      <group ref={blocks}>{children}</group>
      <group ref={drawn} />
    </>
  );
}
