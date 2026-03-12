using QuanLyThuPhiChungCu.Model.Nor;
using QuanLyThuPhiChungCu.Model.DTOs;

namespace QuanLyThuPhiChungCu.Repositories
{
    public interface IUsersRepo
    {
        Task<string> GetYourNameUser(int iduser);
        Task<Users> GetUserByIdAsync(long id);
        Task<IEnumerable<Users>> GetAllUsersAsync();
        Task<int> GetUserCountAsync();
        Task<IEnumerable<UserWithApartmentDto>> GetUsersWithApartmentAsync();
        
        // CRUD Methods
        Task<long> CreateUserAsync(Users user);
        Task<int> UpdateUserAsync(Users user, long id);
        Task<int> DeleteUserAsync(long id);
        Task<Users> GetUserByEmail(string email);
        Task<TenantDashbroad> GetFullAPi_4_DBU(Users u);
        string GenerateJwt(Users user);
        Users DecodeJwt(string token);
    }
}
