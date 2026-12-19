²×hº×.¶Ø^•«-ãM4¡ýuïNÊ×¬ dir * MASS * 0.3;
    const surfaceDrag = offTrack ? dir * MASS * (surface.onGravel ? 1.6 : 1.0) : 0;

    const fx = driveForce - Math.sign(this.vLong || 1) * Math.abs(brakeForce) - drag - rolling - surfaceDrag;
    // ensure brake opposes motion
    let ax = fx / MASS;
    if (input.brake > 0 && speed > 0.5) {
      ax = Math.min(ax, -maxBrakingDeceleration(grip) * input.brake);
    }
    if (input.brake > 0 && speed < 0.5 && input.throttle < 0.05) {
      ax = brakeForce / MASS; // reverse
    }

    // handbrake
    if (input.handbrake && speed > 3) {
      this.vLong *= 0.995;
      ax -= 0.5;
    }

    // desired yaw rate (kinematic bicycle)
    const desiredYaw = (this.vLong / WHEELBASE) * Math.tan(steerAngle);
    // grip limit on lateral accel
    const latAccel = Math.abs(this.vLong * desiredYaw);
    const maxLat = maxLateralAcceleration(grip, this.damage);
    let desiredLimited = desiredYaw;
    if (latAccel > maxLat && Math.abs(this.vLong) > 0.5) {
      desiredLimited = Math.sign(desiredYaw) * (maxLat / Math.abs(this.vLong));
    }
    // blend + damping
    this.yawRate += (desiredLimited - this.yawRate) * Math.min(1, dt * 8);
    this.yawRate -= this.yawRate * 0.5 * dt;
    this.yawRate = THREE.MathUtils.clamp(this.yawRate, -2.6, 2.6);

    // integrate longitudinal
    this.vLong += ax * dt;
    this.vLong = THREE.MathUtils.clamp(this.vLong, -REVERSE_MAX, top);
    // damp side velocity
    this.vLat *= Math.max(0, 1 - 1.8 * dt);
    this.vLat = THREE.MathUtils.clamp(this.vLat, -6, 6);

    this.yaw += this.yawRate * dt;
    this.slipAngle = Math.atan2(this.vLat, Math.abs(this.vLong) + 0.6);
    const latLimit = maxLateralAcceleration(grip, this.damage);
    this.lateralLoad =
      latLimit > 0.01
        ? THREE.MathUtils.clamp(Math.abs(this.vLong * this.yawRate) / latLimit, 0, 1.2)
        : 0;

    const nfx = Math.sin(this.yaw);
    const nfz = Math.cos(this.yaw);
    const nrx = Math.cos(this.yaw);
    const nrz = -Math.sin(this.yaw);
    this.vel.set(
      nfx * this.vLong + nrx * this.vLat,
      0,
      nfz * this.vLong + nrz * this.vLat,
    );
    this.speed = Math.hypot(this.vel.x, this.vel.z);
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    this.wheelDistance += this.speed * dt;
    this.wallImpact = Math.max(0, this.wallImpact - dt * 3);

    const gearSpan = this.maxSpeed / 8;
    this.gear = this.speed < 0.8 ? 1 : Math.min(8, Math.floor(this.speed / gearSpan) + 1);

    // slide metric
    const slide = Math.min(1, Math.abs(this.yawRate) / 2.6 + Math.abs(this.vLat) / 6);
    events.slide = slide;

    return events;
  }

  get topSpeed(): number {
    return (
      this.maxSpeed *
      (this.boostActive ? 1.13 : 1) *
      (1 + 0.055 * this.draft) *
      (1 - 0.02 * this.dirtyAir) *
      (1 - 0.12 * this.damage)
    );
  }

  get forward(): THREE.Vector3 {
    FORWARD.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    return FORWARD;
  }
}

const FORWARD = new THREE.Vector3();
