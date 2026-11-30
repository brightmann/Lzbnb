import 'reflect-metadata'
import {createConnection, getConnection, getConnectionManager} from "typeorm";
import {Post} from "../src/entity/Post";
import {User} from "../src/entity/User";
import {Comment} from '../src/entity/Comment';

// Vercel + Neon: database config comes from env vars, not ormconfig.json
// (the VM deployment still uses ormconfig.json on master).
const create = async ()=>{
    const url = process.env.DATABASE_URL;
    if (!url) {
        throw new Error('DATABASE_URL is not set');
    }
    // @ts-ignore()
    return createConnection({
        type: 'postgres',
        url,
        ssl: { rejectUnauthorized: false },
        synchronize: false,
        logging: false,
        entities:[Post,User, Comment]
    })
}


export const getDatabaseConnection = async()=>{
    const manager = getConnectionManager()
    if(manager.has('default')){
        await manager.get('default').close()
    }
    return await create()
}
