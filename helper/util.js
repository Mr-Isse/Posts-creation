import {promises as fs} from 'fs';
import path from 'path';

const DataFilePatch= path.join(process.cwd(), 'helper/data.json');

export const readData= async()=>{
    const PostData= await fs.readFile(DataFilePatch, 'utf-8');
    return JSON.parse(PostData);
}

export const writeData= async(data)=>{
    const PostData= JSON.stringify(data, null, 2);
    await fs.writeFile(DataFilePatch, PostData, 'utf-8');
}