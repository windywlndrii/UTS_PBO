class Cuti {
    constructor(jenisCuti, maxKuota) {
        this.jenisCuti = jenisCuti;
        this.maxKuota = maxKuota;
        this.namaKaryawan = "";
    }

ajukanCuti(jumlahHari) {
     if (jumlahHari <= this.maxKuota) {
      return `Cuti ${this.jenisCuti} selama ${jumlahHari} hari untuk ${this.namaKaryawan} disetujui.`;
    } else {
      return  ` Kuota ${this.namaKaryawan} tidak cukup untuk mengajukan cuti ini.`;
    }
  }
}

class CutiTahunan extends Cuti {
  constructor() {
    super("Tahunan", 12);
  }
}

class CutiSakit extends Cuti {
  constructor() {
    super("Sakit", 2);
  }
}

class CutiMelahirkan extends Cuti {
  constructor() {
    super("Melahirkan", 90);
  }
}

class Karyawan {
  constructor(nama, peran) {
    this.nama = nama;
    this.peran = peran;
  }

ajukan(cuti, jumlahHari) {
    cuti.namaKaryawan = this.nama;

    console.log(`\n${this.nama} (${this.peran}) mengajukan cuti ${cuti.jenisCuti}`);
    console.log(cuti.ajukanCuti(jumlahHari));
  }
}

const Monci = new Karyawan("Monci", "Staff");
const Timi = new Karyawan("Timi", "Staff");
const Toby = new Karyawan("Toby", "Manajer");

const cutiTahunan = new CutiTahunan();
const cutiSakit = new CutiSakit();
const cutiMelahirkan = new CutiMelahirkan();

Monci.ajukan(cutiTahunan, 10);
Timi.ajukan(cutiSakit, 4);
Toby.ajukan(cutiMelahirkan, 90);