const { parentPort, workerData } = require('worker_threads');
const xlsx = require('xlsx');
const mongoose = require('mongoose');

(async () => {
  try {
    const { filePath, mongoURI } = workerData;
    await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });

    const Agent = require('../models/Agent');
    const User = require('../models/User');
    const Account = require('../models/Account');
    const LOB = require('../models/LOB');
    const Carrier = require('../models/Carrier');
    const Policy = require('../models/Policy');

    const workbook = xlsx.readFile(filePath, { raw: true });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const rows = xlsx.utils.sheet_to_json(sheet, { defval: null });

    for (const r of rows) {
      const agentName = r['Agent - Agent Name'] || r.agent;
      const firstName = r['User - first name'] || r.firstName;
      const email = r['User - email'] || r.email;
      const accountName = r["User's Account - Account Name"] || r.accountName;
      const categoryName = r['Policy Category(LOB) - category_name'] || r.category_name;
      const companyName = r['Policy Carrier - company_name'] || r.company_name;

      const agent = agentName ? await Agent.findOneAndUpdate(
        { agentName }, { agentName }, { upsert: true, new: true }
      ) : null;

      const user = (firstName || email) ? await User.findOneAndUpdate(
        { email }, { firstName, email }, { upsert: true, new: true }
      ) : null;

      const account = (accountName && user) ? await Account.findOneAndUpdate(
        { accountName, userId: user._id }, { accountName, userId: user._id }, { upsert: true, new: true }
      ) : null;

      const lob = categoryName ? await LOB.findOneAndUpdate(
        { category_name: categoryName }, { category_name: categoryName }, { upsert: true, new: true }
      ) : null;

      const carrier = companyName ? await Carrier.findOneAndUpdate(
        { company_name: companyName }, { company_name: companyName }, { upsert: true, new: true }
      ) : null;

      const policyPayload = {
        policy_number: r['Policy Info - policy number'] || r.policy_number,
        policy_start_date: r['Policy Info - policy start date'] ? new Date(r['Policy Info - policy start date']) : null,
        policy_end_date: r['Policy Info - policy end date'] ? new Date(r['Policy Info - policy end date']) : null,
        policy_category: lob ? lob._id : null,
        company_collection_id: carrier ? carrier._id : null,
        user_id: user ? user._id : null,
        account_id: account ? account._id : null,
        agent_id: agent ? agent._id : null
      };

      await Policy.create(policyPayload);
    }

    parentPort.postMessage({ status: 'done', inserted: rows.length });
    process.exit(0);
  } catch (err) {
    parentPort.postMessage({ status: 'error', error: err.message });
    process.exit(1);
  }
})();
