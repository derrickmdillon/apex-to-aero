# Procedurally built reference cars first

The first reference cars are built in code from primitives and extrusions, not modelled in Blender or bought as stock models. The exploded view needs every assembly and component as a separate, named mesh. Stock models are rarely split up that way and are usually replicas of real cars (see ADR-0001). No 3D artist is available yet, so building in code keeps the car explorer from being blocked.

Hand-modelled, low-poly cars with named parts are the long-term target. They should be able to replace the procedural cars without changing the assembly/component data the explorer reads.
