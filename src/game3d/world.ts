    );
    bridge1to2.position.set(0, -1.25, currentZ + 10);
    this.scene.add(bridge1to2);
    this.addGroundCollider(bridge1to2);
    this.createSideFences(currentZ, 20, 16);
    currentZ += 20;

    // =========================================================================
    // 2. STATION 2: FIREBALL ESCAPE (SP 4.4.2) — Soalan 4 hingga 6
    // Focus: DODGING rolling fireballs, using safe alcoves/bays, narrow passages!
    // =========================================================================
    const constrSteelTex = createConstructionSteelTexture();

    const sp2StartIsland = new THREE.Mesh(
      new THREE.BoxGeometry(22, 2.5, 24),
      new THREE.MeshStandardMaterial({ map: constrSteelTex, roughness: 0.5 })
    );
    sp2StartIsland.position.set(0, -1.25, currentZ + 12);
    this.scene.add(sp2StartIsland);
    this.addGroundCollider(sp2StartIsland);
    this.createSideFences(currentZ, 24, 22);

    this.createSpawnCircle(new THREE.Vector3(0, 0, currentZ + 8), 0x0EA5E9);
    this.createFlagPole(new THREE.Vector3(-7, 0, currentZ + 8), 'PUSINGAN 2', 0x0EA5E9);
    this.createArchway(new THREE.Vector3(0, 0, currentZ + 18), 'PUSINGAN 2: FIREBALL ESCAPE', 0x0284C7);

    // Exact SP 2 Starting Point
    this.spCheckpoints['SP 4.4.2'] = new THREE.Vector3(0, 1.2, currentZ + 8);

    const sp2TriggerBox = new THREE.Box3(
      new THREE.Vector3(-10, 0, currentZ + 2),
      new THREE.Vector3(10, 6, currentZ + 20)
    );
    this.triggerZones.push({
      type: 'CHECKPOINT',
      box: sp2TriggerBox,
      spCode: 'SP 4.4.2',
      questionGlobalIndex: -1,
      optionIndex: -1,
      label: 'SP_START_SP 4.4.2'
    });

    currentZ += 24;

    for (let q = 0; q < 3; q++) {
      const qIndex = 3 + q; // 3..5
      this.questionCheckpoints[qIndex] = new THREE.Vector3(0, 1.2, currentZ);

      // Fireball Gauntlet Corridor (wide floor with side safety bays)
      const corridorLength = 26;
      const corridorFloor = new THREE.Mesh(
        new THREE.BoxGeometry(16, 2.5, corridorLength),
        new THREE.MeshStandardMaterial({ map: constrSteelTex, roughness: 0.6 })
      );
      corridorFloor.position.set(0, -1.25, currentZ + corridorLength / 2);
      this.scene.add(corridorFloor);
      this.addGroundCollider(corridorFloor);

      // Safe alcoves / bays on sides (Green marked safety zones where fireballs never go!)
      this.createSafeAlcove(new THREE.Vector3(-8.5, 0, currentZ + 8), 1);
      this.createSafeAlcove(new THREE.Vector3(8.5, 0, currentZ + 16), -1);

      // Side walls to contain fireballs
      this.createSideWalls(currentZ, corridorLength, 16);

      // ROLLING FIREBALLS:
      // Fireball 1 (moving across X)
      this.createRollingFireball(
        new THREE.Vector3(-5.5, 1.2, currentZ + 8),
        -6.0,
        6.0,
        3.8 + q * 0.4
      );

      // Fireball 2 (moving across X with opposite phase)
      this.createRollingFireball(
        new THREE.Vector3(5.5, 1.2, currentZ + 17),
        -6.0,
        6.0,
        -(4.2 + q * 0.4)
      );

      // Question Answer Platforms at end of fireball corridor
      const platZ = currentZ + corridorLength + 6;
            );
      landingIsland.position.set(0, -1.25, stageStartZ + 49.8);
      this.scene.add(landingIsland);
      this.addGroundCollider(landingIsland);
      this.createSideFences(stageStartZ + 44.8, 10, 16);
      this.createSpawnCircle(new THREE.Vector3(0, 0, stageStartZ + 49.8), 0x10B981);

      // Trigger Zone on Landing Island (crosses bridge -> proceeds to next stage)
      const landTriggerBox = new THREE.Box3(
        new THREE.Vector3(-7.5, -0.3, stageStartZ + 45.0),
        new THREE.Vector3(7.5, 3.5, stageStartZ + 54.0)
      );
      this.triggerZones.push({
        type: 'CHECKPOINT',
        box: landTriggerBox,
        spCode: 'SP 4.4.4',
        questionGlobalIndex: qIndex,
        optionIndex: -1,
        label: `STATION4_LANDING_${qIndex}`
      });

      currentZ = stageStartZ + 55;
    }

    // Direct solid bridge connecting Station 4 to Victory Summit
    const bridge4toVictory = new THREE.Mesh(
      new THREE.BoxGeometry(18, 2.5, 24),
      new THREE.MeshStandardMaterial({ map: goldTex, roughness: 0.4 })
    );
    bridge4toVictory.position.set(0, -1.25, currentZ + 12);
    this.scene.add(bridge4toVictory);
    this.addGroundCollider(bridge4toVictory);
    this.createSideFences(currentZ, 24, 18);
    currentZ += 24;

    // =========================================================================
    // 5. VICTORY SUMMIT (FINISH LINE)
    // =========================================================================
    const finishPlatform = new THREE.Mesh(
      new THREE.BoxGeometry(26, 2.5, 42),
      new THREE.MeshStandardMaterial({ map: goldTex, roughness: 0.4 })
    );
    finishPlatform.position.set(0, -1.25, currentZ + 21);
    this.scene.add(finishPlatform);
    this.addGroundCollider(finishPlatform);
    this.createSideFences(currentZ, 42, 26);

    this.createArchway(new THREE.Vector3(0, 0, currentZ + 8), 'GARISAN PENAMAT', 0xEAB308);

    const finishTriggerBox = new THREE.Box3(
      new THREE.Vector3(-10, 0, currentZ + 6),
      new THREE.Vector3(10, 6, currentZ + 11)
    );
    this.triggerZones.push({
      type: 'FINISH',
      box: finishTriggerBox,
      spCode: 'NONE',
      questionGlobalIndex: 11,
      optionIndex: -1,
      label: 'FINISH_LINE'
    });

    this.createVictoryTrophy(new THREE.Vector3(0, 1.5, currentZ + 26));
    this.createConfettiParticles(new THREE.Vector3(0, 7, currentZ + 26));
  }

  // ===========================================================================
  // HAZARDS BUILDERS & COLLISION CHECK
  // ===========================================================================

  private createRollingFireball(pos: THREE.Vector3, minX: number, maxX: number, speed: number) {
    });
    this.rotatingLasers.forEach(rl => {
      rl.group.rotation.y = 0;
    });
    this.fallingBlocks.forEach(fb => {
      fb.mesh.position.y = fb.initialY;
      fb.state = 'WAITING';
      fb.timer = 1.5;
    });
  }

  // ===========================================================================
  // BUILDER HELPERS FOR ENVIRONMENT
  // ===========================================================================

  private createSpawnCircle(pos: THREE.Vector3, colorHex: number) {
    const circleMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(2.8, 2.8, 0.08, 24),
      new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.3 })
    );
    circleMesh.position.set(pos.x, pos.y + 0.05, pos.z);
    this.scene.add(circleMesh);

    const innerRing = new THREE.Mesh(
      new THREE.RingGeometry(1.6, 2.3, 24),
      new THREE.MeshBasicMaterial({ color: 0xFFFFFF, side: THREE.DoubleSide })
    );
    
    // 3. Station 4: Falling Blocks update
    for (const fb of this.fallingBlocks) {
      if (fb.state === 'WAITING') {
        fb.timer -= delta;
        if (fb.timer <= 0) {
          fb.state = 'FALLING';
        }
      } else if (fb.state === 'FALLING') {
        fb.mesh.position.y -= fb.speed * delta;
        if (fb.mesh.position.y <= fb.targetY) {
          fb.mesh.position.y = fb.targetY;
          fb.state = 'RISING';
          fb.timer = 1.0; // stays on ground 1s
        }
      } else if (fb.state === 'RISING') {
        fb.timer -= delta;
        if (fb.timer <= 0) {
          fb.mesh.position.y += 4.0 * delta;
          if (fb.mesh.position.y >= fb.initialY) {
            fb.mesh.position.y = fb.initialY;
            fb.state = 'WAITING';
            fb.timer = 1.5 + Math.random() * 2.0;
          }
        }
      }
      fb.box.setFromObject(fb.mesh);
    }

    // 4. Moving platforms in Station 1 (Slow, predictable movement in ONE direction only)
    this.movingPlatforms.forEach(p => {
      if (p.axis === 'z_forward') {
        p.mesh.position.z += p.speed * delta;
        if (p.maxZ !== undefined && p.minZ !== undefined && p.mesh.position.z >= p.maxZ) {
          p.mesh.position.z = p.minZ;
        }
      } else if (p.axis === 'y') {
        const t = time * p.speed + p.offset;
        p.mesh.position.y = p.initialY + Math.sin(t) * p.amplitude;
      } else {
        p.mesh.position.x = p.initialX;
      }

      p.mesh.updateMatrixWorld(true);
      p.collider.box.setFromObject(p.mesh);

      if (p.trigger) {
        p.trigger.box.copy(p.collider.box);
        p.trigger.box.min.y += 0.8;
        p.trigger.box.max.y += 2.0;
      }
    });

    // 5. Falling Tiles (SP 4.4.4 answers)
    this.fallingTiles.forEach(tile => {
      if (tile.isFalling) {
        tile.fallSpeed += 18.0 * delta;
        tile.mesh.position.y -= tile.fallSpeed * delta;
        tile.mesh.rotation.x += delta * 1.5;
        tile.mesh.rotation.z += delta * 0.8;
        tile.collider.box.setFromObject(tile.mesh);
      }
    });

    // 6. Lava texture flow
    if (this.lavaMesh) {
      const mat = this.lavaMesh.material as THREE.MeshStandardMaterial;
      if (mat.map) {
        mat.map.offset.y += delta * 0.04;
        mat.map.offset.x += delta * 0.02;
      }
    }

    // 7. Ember particles
    if (this.emberParticles) {
      const posAttr = this.emberParticles.geometry.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        let y = posAttr.getY(i) + delta * 3.5;
        if (y > 20) y = 0;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
    }

    // 8. Trophy & Confetti
    if (this.trophyMesh) {
      this.trophyMesh.rotation.y += delta * 1.2;
    }

    if (this.confettiParticles && this.confettiParticles.visible) {
      const posAttr = this.confettiParticles.geometry.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        let y = posAttr.getY(i) - delta * 4.5;
        if (y < -3) y = 14;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
    }

    // 9. Warning beacons
    this.warningBeacons.forEach(b => {
      b.rotation.y += delta * 4.0;
    });
  }

  public dispose() {
    this.groundColliders = [];
    this.triggerZones = [];
    this.movingPlatforms = [];
    this.fallingTiles = [];
    this.fireballs = [];
    this.rotatingLasers = [];
    this.fallingBlocks = [];
    this.temporaryTiles = [];
    this.station4Tiles = [];
    this.station4Barriers = [];
    this.signs = {};
  }
}
