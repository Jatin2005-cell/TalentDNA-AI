import MainLayout from "../layouts/MainLayout";
import ProfileSettings from "../components/settings/ProfileSettings";

export default function Settings() {

  return (

    <MainLayout>

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          Settings
        </h1>

        <p className="text-slate-500 mt-2">
          Manage your recruiter profile and application preferences.
        </p>

      </div>

      <ProfileSettings />

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mt-8">

        <h2 className="text-2xl font-semibold mb-5">
          AI Configuration
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <div>

            <label className="text-sm text-slate-600">
              Shortlist Score
            </label>

            <input
              type="number"
              defaultValue={85}
              className="mt-2 w-full border rounded-lg px-4 py-2"
            />

          </div>

          <div>

            <label className="text-sm text-slate-600">
              Hidden Gem Score
            </label>

            <input
              type="number"
              defaultValue={90}
              className="mt-2 w-full border rounded-lg px-4 py-2"
            />

          </div>

          <div>

            <label className="text-sm text-slate-600">
              Max Candidates
            </label>

            <input
              type="number"
              defaultValue={100}
              className="mt-2 w-full border rounded-lg px-4 py-2"
            />

          </div>

        </div>

        <button className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg">
          Update AI Settings
        </button>

      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mt-8">

        <h2 className="text-2xl font-semibold mb-5">
          Dashboard Preferences
        </h2>

        <div className="space-y-4">

          <label className="flex items-center gap-3">
            <input type="checkbox" defaultChecked />
            Show Analytics
          </label>

          <label className="flex items-center gap-3">
            <input type="checkbox" defaultChecked />
            Show AI Insights
          </label>

          <label className="flex items-center gap-3">
            <input type="checkbox" defaultChecked />
            Enable Notifications
          </label>

        </div>

      </div>

    </MainLayout>

  );

}