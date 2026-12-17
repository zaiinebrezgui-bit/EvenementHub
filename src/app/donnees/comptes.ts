export interface Compte{
    email: string;
    motDePasse:string;
    nom:string;
    role:'etudiant'|'organisateur';
}
export const COMPTES:Compte[]=[
    {email:'etudiant@iset.tn',motDePasse:'etudiant123',nom:'Zaineb Rezgui',role:'etudiant'},
    {email:'club@iset.tn',motDePasse:'club123',nom:'israa aydi',role:'organisateur'},
]