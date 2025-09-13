export class Titre {
  constructor(
    public id: string,
    public name: string,
    public description: string = "",
    public genre: string,
    public annee: number,
    public nomFichier: string,
    public nomImage: string = "",
    public vue: number = 0,
    public rate: number[] = [],
    public artisteName: string = "",
    public audioPath?: string,
  ) { }
}

export class Album {
  constructor(
    public name: string,
    public annee: number,
    public titres: Titre[]
  ) { }
}

export class Playlist {
  constructor(
    public nom: string,
    public playlist_titres: Titre[] = []
  ) { }
}

export class User {
  public id: string;
  public avatar: string = '';
  public preferences: string[] = [];
  public sauvegardes: Titre[] = [];
  public historiques: Titre[] = [];
  public playlists: Playlist[] = [];

  constructor(
    public fullname: string,
    public prenom: string,
    public telephone: number,
    public age: number,
    public sex: string,
    public userName: string,
    public userEmail: string,
    public password: string,
    public role: string
  ) {
    this.id = Math.round(Math.random() * 1000) + fullname.slice(0, 3) + age;
  }
}

export class Artist extends User {
  constructor(
    public idArtiste: string,
    public titres: Titre[],
    public albums: Album[],
    fullname: string,
    prenom: string,
    telephone: number,
    age: number,
    sex: string,
    userName: string,
    userEmail: string,
    password: string,
    role: string
  ) {
    super(fullname, prenom, telephone, age, sex, userName, userEmail, password, role);
  }
}
