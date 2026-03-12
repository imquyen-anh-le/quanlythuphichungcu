using Dapper;
using QuanLyThuPhiChungCu.Model.DTOs;
using QuanLyThuPhiChungCu.Model.Nor;

namespace QuanLyThuPhiChungCu.Repositories
{
    public class DebtsRepo : BaseRepo,IDebtsRepo
    {
        public DebtsRepo(IConfiguration configuration) : base(configuration)
        {
        }

        public async Task<decimal> GetRemainingAmountByUserIdAsync(long id)
        {
            using var con = Getconnection();
            string query = "SELECT SUM(RemainingAmount) FROM Debts WHERE UserId = @id";
            var total = await con.QuerySingleOrDefaultAsync<decimal?>(query, new { id });
            return total ?? 0;
        }

        public async Task<decimal> GetTotalRemainingAmountAsync()
        {
            using var con = Getconnection();
            string query = "SELECT SUM(RemainingAmount) FROM Debts";
            var total = await con.QuerySingleOrDefaultAsync<decimal?>(query);
            return total ?? 0;
        }

        public async Task<int> GetDebtorCountAsync()
        {
            using var con = Getconnection();
            string query = @"SELECT COUNT(*) FROM (
                           SELECT UserId, COUNT(*) FROM Debts
                           GROUP BY UserId) AS DebtorCount";
            var count = await con.QuerySingleAsync<int>(query);
            return count;
        }

        public async Task<decimal> GetDebtByMonthAsync(int month,long userid)
        {
            string condi2 = "";
            if(userid != 0)
            {
                condi2 = $@" And b.UserId = {userid}";
            }
            using var con = Getconnection();
            string query = $@"SELECT SUM(RemainingAmount) AS SumCongNoThang 
                           FROM Debts AS d
                           JOIN Bills AS b ON b.BillId = d.BillId
                           WHERE MONTH(b.BillMonth) = @month{condi2}";
            var total = await con.QuerySingleOrDefaultAsync<decimal?>(query, new { month = month });
            return total ?? 0;
        }
        public async Task<decimal> GetSumDebtofUserAsync(long userid)
        {
            using var con = Getconnection();
            string query = $@"SELECT SUM(RemainingAmount) AS SumDebt 
                           FROM Debts AS d
                           JOIN Bills AS b ON b.BillId = d.BillId
                           WHERE b.UserId = @userid";
            var total = await con.QuerySingleOrDefaultAsync<decimal?>(query, new { userid = userid });
            return total ?? 0;
        }
        public async Task<Debts?> GetDebtByIdAsync(long id)
        {
            return await GetByIDAsync<Debts>(id);
        }

        public async Task<IEnumerable<Debts>> GetAllDebtsAsync()
        {
            return await GetAllAsync<Debts>();
        }
        public async Task<IEnumerable<CongNoUsers>> GetLisstDebtsofUser(int UserId)
        {
            using var con = Getconnection();
            var query = $@"select Month(b.BillMonth) as thang,Year(b.BillMonth) as nam,b.BillId,b.TotalAmount,
                        case 
                        when d.DebtId is null then b.TotalAmount 
                        else d.RemainingAmount 
                        end as congno
                        from Bills as b 
                        full join Debts as d
                        on b.BillId = d.BillID 
                        where b.Status = 'Unpaid'
                        and b.UserId = {UserId}";
            var listdebts = await con.QueryAsync<CongNoUsers>(query);
            return listdebts;
        }
        public async Task<long> CreateDebtAsync(Debts debt)
        {
            return await AddnewAsync<Debts>(debt);
        }

        public async Task<int> UpdateDebtAsync(Debts debt, long id)
        {
            return await UpdateAsync<Debts>(debt, id);
        }

        public async Task<int> DeleteDebtAsync(long id)
        {
            return await DeleteAsync<Debts>(id);
        }
    }
}
