²×hº×.¶Ø^•«-ãM4¡ýûënÊ×¬ed circuits JSON');
  }

  private importTracks(file: File, mode: GameMode): void {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed: unknown = JSON.parse(String(reader.result));
        const list = Array.isArray(parsed)
          ? parsed
          : (parsed as { tracks?: unknown }).tracks;
        if (!Array.isArray(list)) throw new Error('invalid');
        const additions: SavedTrack[] = [];
        for (const raw of list) {
          const valid = validateSavedTrack(raw);
          if (!valid || valid.points.length < 12) continue;
          valid.id = `import-${Date.now().toString(36)}-${additions.length}`;
          valid.name = valid.name || 'Imported Circuit';
          valid.width = valid.width || this.settings.width;
          valid.kerb = valid.kerb || this.settings.kerb;
          valid.updated = Date.now();
          additions.push(valid);
        }
        if (!additions.length) {
          this.ui.toast('No valid circuits found');
          return;
        }
        this.savedTracks = [...additions, ...this.savedTracks];
        saveSavedTracks(this.savedTracks);
        this.ui.toast(`Imported ${additions.length} circuit(s)`);
        this.showTracks(mode);
      } catch {
        this.ui.toast('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  }

  // --------------------------------------------------------- championship
  private openChampionship(): void {
    if (!this.champ) {
      this.showSeasonBuilder();
      return;
    }
    this.showChampionship();
  }

  /** Choose the circuits and round order for a new championship season. */
  private showSeasonBuilder(): void {
    this.disposeRace();
    this.ui.seasonBuilder({
      presets: PRESETS,
      customs: this.customDefs(),
      initial: this.champ?.season ?? defaultCalendar(this.customDefs()),
      onConfirm: (calendar) => {
        this.champ = syncPlayerIdentity(createSeason(this.customDefs(), this.livery, calendar), this.livery);
        saveChampionship(this.champ);
        this.showChampionship();
      },
      onCancel: () => {
        if (this.champ) this.showChampionship();
        else this.showHome();
      },
    });
  }

  private showChampionship(): void {
    this.disposeRace();
    const champ = this.champ;
    if (!champ) {
      this.showHome();
      return;
    }
    this.garage.setLivery(this.livery);
    const nextTrack = champ.complete ? null : champ.season[champ.round] ?? null;
    this.ui.championship({
      state: champ,
      drivers: sortedDrivers(champ),
      constructors: sortedConstructors(champ),
      nextTrack,
      complete: champ.complete,
      onStart: () => {
        if (nextTrack) this.showSetup(nextTrack, 'championship');
      },
      onReset: () => {
        if (!window.confirm('Start a brand new season? Current standings will be erased.')) return;
        this.showSeasonBuilder();
      },
      onBack: () => this.showHome(),
    });
  }
}

new App();
