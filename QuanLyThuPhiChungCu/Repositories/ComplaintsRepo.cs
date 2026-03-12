using Dapper;
using QuanLyThuPhiChungCu.Model.Nor;

namespace QuanLyThuPhiChungCu.Repositories
{
    public class ComplaintsRepo : BaseRepo,IComplaintsRepo
    {
        public ComplaintsRepo(IConfiguration configuration) : base(configuration)
        {
        }
        public async Task<int> GetComplaintCountAsync()
        {
            using var con = Getconnection();
            string query = "SELECT COUNT(*) FROM Complaints";
            var count = await con.QuerySingleAsync<int>(query);
            return count;
        }

        public async Task<IEnumerable<Complaints>> GetAllComplaintsAsync()
        {
            return await GetAllAsync<Complaints>();
        }

        public async Task<Complaints?> GetComplaintByIdAsync(long id)
        {
            return await GetByIDAsync<Complaints>(id);
        }

        public async Task<long> CreateComplaintAsync(Complaints complaint)
        {
            return await AddnewAsync<Complaints>(complaint);
        }

        public async Task<int> UpdateComplaintAsync(Complaints complaint, long id)
        {
            return await UpdateAsync<Complaints>(complaint, id);
        }

        public async Task<int> DeleteComplaintAsync(long id)
        {
            return await DeleteAsync<Complaints>(id);
        }
    }
}
