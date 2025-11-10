const { VM } = require('vm2');

// Supported language aliases
const jsLangs = new Set(['js', 'javascript', 'node']);

exports.runCode = async (req, res, next) => {
  try {
    const { language, source, stdin } = req.body || {};

    if (!language || !source) {
      return res.status(400).json({ success: false, message: 'language and source are required' });
    }

    const lang = language.toLowerCase();

    // Fast, local JS sandbox using vm2
    if (jsLangs.has(lang)) {
      // capture console.log
      let output = [];
      const vm = new VM({
        timeout: 3000,
        sandbox: {
          console: {
            log: (...args) => output.push(args.map(a => String(a)).join(' ')),
            error: (...args) => output.push(args.map(a => String(a)).join(' ')),
          },
          stdin: stdin || ''
        }
      });

      try {
        // Run the code
        const result = vm.run(`(async () => { ${source} })()`);
        // if result is a Promise, await
        if (result && typeof result.then === 'function') {
          await result;
        }
      } catch (err) {
        output.push('Error: ' + err.message);
      }

      return res.json({ success: true, data: { stdout: output.join('\n') } });
    }

    // For other languages, try proxying to Judge0 if configured
    const judgeUrl = process.env.JUDGE0_URL;
    const judgeKey = process.env.JUDGE0_KEY;
    if (judgeUrl) {
      // Basic proxy to Judge0-like API
      const axios = require('axios');
      // Map languages if necessary (caller should provide language id or name)
      const payload = {
        source_code: source,
        language_id: req.body.language_id || null,
        stdin: stdin || ''
      };

      try {
        const headers = { 'Content-Type': 'application/json' };
        if (judgeKey) headers['X-Auth-Token'] = judgeKey;
        const submitRes = await axios.post(`${judgeUrl}/submissions?base64_encoded=false&wait=true`, payload, { headers });
        return res.json({ success: true, data: submitRes.data });
      } catch (err) {
        return res.status(500).json({ success: false, message: 'Judge proxy error', error: err.message });
      }
    }

    // Not implemented for other languages in local dev
    return res.status(501).json({ success: false, message: 'Run not implemented for this language locally. Configure JUDGE0_URL to enable other languages.' });
  } catch (err) {
    next(err);
  }
};
