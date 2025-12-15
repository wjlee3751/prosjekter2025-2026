
const fs = require('fs').promises;
const path = require('path');


const DATA_FILE = path.join(__dirname, 'cases.json');

/**
 * cases.json 파일에서 모든 지원 건 데이터를 읽어옵니다.
 * 파일이 없거나 오류가 발생하면 빈 배열을 반환합니다.
 */
const readCases = async () => {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error && error.code === 'ENOENT') return [];
        console.error('Error reading data file:', error.message);
        return [];
    }
};

const writeCases = async (cases) => {
    try {
        const jsonString = JSON.stringify(cases, null, 2);
        await fs.writeFile(DATA_FILE, jsonString, 'utf8');
        return true;
    } catch (error) {
        console.error('Error writing data file.', error.message);
        throw error;
    }
};

module.exports = {
    readCases,
    writeCases
};