沧h鹤.敦^暙-鉓4↓哼經首琭lag.classList.toggle('red', red);
      flag.classList.toggle('blue', !red && !yellow && s.blueFlag);
      flag.classList.toggle('sc', !red && (s.scActive || vsc || ending) && !s.blueFlag);
      const label = red
        ? s.phase === 'suspended'
          ? 'RED FLAG 路 RACE SUSPENDED'
          : 'RED FLAG'
        : ending
          ? 'SAFETY CAR IN 路 NO OVERTAKING UNTIL THE LINE'
          : s.scActive
            ? s.scPhase === 'in-lap'
              ? 'SAFETY CAR 路 IN THIS LAP'
              : 'SAFETY CAR 路 NO OVERTAKING'
            : vsc
              ? 'VIRTUAL SAFETY CAR 路 STAY UNDER THE LIMIT'
              : s.blueFlag && !yellow
            ? 'BLUE FLAG 路 LET LEADER THROUGH'
            : s.flag === 'double-yellow'
              ? `DOUBLE YELLOW 路 SECTOR ${s.flagSector}`
              : s.flag === 'yellow'
                ? `YELLOW 路 SECTOR ${s.flagSector}`
                : '';
      if (flag.textContent !== label) flag.textContent = label;
    }

    const air = this.els['h-air'];
    if (air) {
      const tow = Math.max(0, Math.min(1, s.tow));
      const dirty = Math.max(0, Math.min(1, s.dirtyAir));
      const towEl = this.els['h-air-tow'];
      const dirtyEl = this.els['h-air-dirty'];
      if (towEl) towEl.style.width = `${Math.round(tow * 50)}%`;
      if (dirtyEl) dirtyEl.style.width = `${Math.round(dirty * 50)}%`;
      air.classList.toggle('active', Math.max(tow, dirty) > 0.06);
      air.classList.toggle('tow', tow > dirty + 0.06);
      air.classList.toggle('dirty', dirty > tow + 0.06);
      const label = this.els['h-air-label'];
      if (label) {
        const text =
          dirty > tow + 0.06
            ? `DIRTY AIR ${Math.round(dirty * 100)}%`
            : tow > dirty + 0.06
              ? `SLIPSTREAM ${Math.round(tow * 100)}%`
              : tow > 0.06
                ? 'IN THE WAKE'
                : 'CLEAN AIR';
        if (label.textContent !== text) label.textContent = text;
      }
    }

    const cd = this.els['h-countdown'];
    if (cd) {
      const show = s.phase === 'countdown';
      cd.classList.toggle('hidden', !show);
      if (show) {
        const txt = s.countdown > 0 ? String(Math.ceil(s.countdown)) : 'GO';
        if (txt !== this.lastCount) {
          cd.textContent = txt;
          this.lastCount = txt;
          cd.classList.remove('pop');
          void cd.offsetWidth;
          cd.classList.add('pop');
        }
      } else this.lastCount = '';
    }

    // the gantry lights exist for the start only: once racing they disappear
    this.lightsHost?.classList.toggle('hidden', s.phase !== 'countdown');
    this.lights.forEach((dot, i) => {
      dot.classList.toggle('on', s.phase === 'countdown' && i < s.lightsOn);
    });

    const er = this.els['h-extra'];
    if (er) {
      er.textContent = s.offTrack
        ? 'OFF TRACK'
        : s.penalty > 0
          ? `PENALTY +${s.penalty}S`
          : s.message || this.extraBase;
    }

    this.minimap.draw(s.cars);
  }
}
