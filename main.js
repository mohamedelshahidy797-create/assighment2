// Q1
function logPaths() {
  console.log({ File: __filename, Direction: __dirname })
}

logPaths()
//_______________________________________

///q2

function into(params) {
    const path = require('path')

function getFileName(filePath) {
  return path.basename(filePath)
}

console.log(getFileName('/user/files/report.pdf'))
}
into()

//________________________________


// q3

function into2(params) {
    const path = require('path')

function buildPath(obj) {
  return path.join(obj.dir, obj.name + obj.ext)
}

console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }))

    
}
into2()
//_____________________________________________

// q4

function into3(params) {
    const path = require('path')

function getExt(filePath) {
  return path.extname(filePath)
}

console.log(getExt('/docs/readme.md'))
    
}
into3()
//______________________________________________

//q5
function into4(params) {
    const path = require('path')

function parsePath(filePath) {
  const parsed = path.parse(filePath)
  return { Name: parsed.name, Ext: parsed.ext }
}

console.log(parsePath('/home/app/main.js'))
}
into4()

//______________________

// q6

function into5(params) {
    const path = require('path')

function isAbsolute(filePath) {
  return path.isAbsolute(filePath)
}

console.log(isAbsolute('/home/user/file.txt'))
    
}
into5()

//_________________


//q7
function into6(params) {
    const path = require('path')

function joinPaths(...segments) {
  return path.join(...segments)
}

console.log(joinPaths("src", "components", "App.js"))
    
}
into6()

// q8

    function into7(params) {
        const path = require('path')

function resolvePath(relativePath) {
  return path.resolve(relativePath)
}

console.log(resolvePath('./index.js'))
        
    }
    into7()

    //q9

    function into8(params) {
        const path = require('path')

function joinTwo(p1, p2) {
  return path.join(p1, p2)
}

console.log(joinTwo('/folder1', 'folder2/file.txt'))
        
    }
    into8()

    //q10
    function into10(params) {
      const fs = require('fs')

function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error(err)
      return
    }
    const name = filePath.split('/').pop()
    console.log(`The ${name} is deleted.`)
  });
}

deleteFile('/path/to/file.txt')
      
    }
    into10()
//q11
function into11(params) {
  const fs = require('fs');

function createFolder(dirPath) {
  try {
    fs.mkdirSync(dirPath);
    console.log("Success");
  } catch (err) {
    console.error(err);
  }
}

createFolder('./newFolder');

  
}
into11()

//q12
function emit1(params) {
  const EventEmitter = require('events')
const emitter = new EventEmitter();

emitter.on('start', () => {
  console.log('Welcome event triggered!')
});

emitter.emit('start')

  
}
emit1()
//13
function emit2(params) {
  const EventEmitter = require('events')
const emitter = new EventEmitter()

emitter.on('login', (username) => {
  console.log(`User logged in: ${username}`)
});

emitter.emit('login', 'Ahmed')
  
}
emit2()

//q14

function into14(params) {
  const fs = require('fs')

function readFileSync(filePath) {
  const content = fs.readFileSync(filePath, 'utf8')
  console.log(content);
}

readFileSync('./notes.txt')
  
}
into14()

//q15
function into15(params) {
  const fs = require('fs')

function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.error(err)
      return;
    }
    console.log('File written successfully')
  });
}

writeFileAsync('./async.txt', 'Async save')
  
}
into15()


//q16
function into16(params) {
  const fs = require('fs')

function checkExists(filePath) {
  return fs.existsSync(filePath)
}

console.log(checkExists('./notes.txt'))
  
}
into16()


//q17

const os = require('os')

function getSystemInfo() {
  return { Platform: os.platform(), Arch: os.arch() }
}

console.log(getSystemInfo())
// q18

function into18(params) {
  const fs = require('fs');

function readInChunks(filePath) {
  const readableStream = fs.createReadStream(filePath, { encoding: 'utf8' });

  readableStream.on('data', (chunk) => {
    console.log(chunk);
  });

  readableStream.on('end', () => {
    console.log('Finished reading the file.');
  });

  readableStream.on('error', (err) => {
    console.error(err);
  });
}

readInChunks('./big.txt');


}
into18()

//19
const fs = require('fs')

function copyFileWithStreams(sourcePath, destPath) {
  const readableStream = fs.createReadStream(sourcePath)
  const writableStream = fs.createWriteStream(destPath)
  readableStream.pipe(writableStream);

  writableStream.on('finish', () => {
    console.log('File copied using streams')
  });

  readableStream.on('error', (err) => {
    console.error(err)
  });

  writableStream.on('error', (err) => {
    console.error(err)
  });
}

copyFileWithStreams('./source.txt', './dest.txt')



//20 
function into20(params) {
  
const fs = require('fs')
const zlib = require('zlib')
const { pipeline } = require('stream')

function compressFile(sourcePath, destPath) {
  const readableStream = fs.createReadStream(sourcePath)
  const gzip = zlib.createGzip()
  const writableStream = fs.createWriteStream(destPath)

  pipeline(readableStream, gzip, writableStream, (err) => {
    if (err) {
      console.error('Pipeline failed:', err)
      return
    }
    console.log('File compressed successfully.')
  })
}

compressFile('./data.txt', './data.txt.gz')


}
into20()


//PART 2*****
//q1
function intoQ1(params) {
  const express = require('express')
const fs = require('fs')
const path = require('path')

const app = express()
app.use(express.json())
const usersFile = path.join(__dirname, 'users.json')

function readUsers() {
  if (!fs.existsSync(usersFile)) {
    return [];
  }
  const data = fs.readFileSync(usersFile, 'utf8')
  return data ? JSON.parse(data) : []
}

function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2))
}

app.post('/user', (req, res) => {
  const { name, age, email } = req.body

  const users = readUsers()

  const emailExists = users.some(user => user.email === email)

  if (emailExists) {
    return res.json({ message: "Email already exists." })
  }

  users.push({ name, age, email })
  saveUsers(users)
  res.json({ message: "User added successfully." })
});

app.listen(3000, () => {
  console.log('Server running on port 3000')
});
  
}
intoQ1()

//q2
function intoQ2(params) {
  const express = require('express')
const fs = require('fs')
const path = require('path')

const app = express()
app.use(express.json())

const usersFile = path.join(__dirname, 'users.json')

function readUsers() {
  if (!fs.existsSync(usersFile)) {
    return [];
  }
  const data = fs.readFileSync(usersFile, 'utf8')
  return data ? JSON.parse(data) : []
}

function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2))
}

app.patch('/user/:id', (req, res) => {
  const userId = req.params.id
  const { name, age, email } = req.body

  const users = readUsers()

  const user = users.find(u => u.id == userId)

  if (!user) {
    return res.json({ message: "User ID not found." })
  }

  if (name !== undefined) user.name = name
  if (age !== undefined) user.age = age
  if (email !== undefined) user.email = email

  saveUsers(users)

  res.json({ message: "User age updated successfully." })
});

app.listen(3000, () => {
  console.log('Server running on port 3000')
})
}
intoQ2()