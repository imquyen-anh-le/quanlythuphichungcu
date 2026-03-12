using Dapper;
using QuanLyThuPhiChungCu.Model.DTOs;
using QuanLyThuPhiChungCu.Model.Nor;

namespace QuanLyThuPhiChungCu.Repositories
{
    public class ApartmentsRepo : BaseRepo,IApartmentsRepo
    {
        public ApartmentsRepo(IConfiguration configuration) : base(configuration)
        {
        }

        public async Task<IEnumerable<ApartmentWithTenantDto>> GetApartmentsWithTenantsAsync()
        {
            using var con = Getconnection();
            string query = @"SELECT ta.*, a.DepartID, a.Floor, a.Dientich, a.apartment_name 
                           FROM Apartments AS a 
                           JOIN TenantApartments AS ta ON a.DepartID = ta.DepartID";
            var result = await con.QueryAsync<ApartmentWithTenantDto>(query);
            return result;
        }

        public async Task<Apartments?> GetApartmentByIdAsync(long id)
        {
            return await GetByIDAsync<Apartments>(id);
        }

        public async Task<IEnumerable<Apartments>> GetAllApartmentsAsync()
        {
            return await GetAllAsync<Apartments>();
        }

        public async Task<long> CreateApartmentAsync(Apartments apartment)
        {
            return await AddnewAsync<Apartments>(apartment);
        }

        public async Task<int> UpdateApartmentAsync(Apartments apartment, long id)
        {
            return await UpdateAsync<Apartments>(apartment, id);
        }

        public async Task<int> DeleteApartmentAsync(long id)
        {
            return await DeleteAsync<Apartments>(id);
        }
    }
}
